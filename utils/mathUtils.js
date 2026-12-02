import { parse, compile, evaluate } from 'mathjs';
import { DEGREE_WORD_MAP } from './constants';

/**
 * Analyzes a mathematical expression to determine its type and variables
 * @param {string} expression - The mathematical expression to analyze
 * @returns {Object} Object containing type and letter (if applicable)
 */
export const analyzeFunction = (expression) => {
  // Convert to lowercase for consistent analysis
  expression = expression.toLowerCase();
  
  // Check for limit expressions
  if (expression.includes("lim")) {
    const limitMatch = expression.match(/lim.*?([a-z])\s*\\?to/);
    const variable = limitMatch ? limitMatch[1] : "";
    return {
      type: "Find the limit",
      letter: variable
    };
  }
  
  // Check for polynomial equations (with powers)
  else if (/\b[a-z](\^|\*\*)\d+\b/.test(expression)) {
    const match = expression.match(/\b([a-z])(\^|\*\*)(\d+)\b/);
    const variable = match ? match[1] : "";
    const degree = match ? match[3] : "";
    const degreeWord = DEGREE_WORD_MAP[degree] || degree;
    
    return {
      type: `Solve the ${degreeWord} degree equation`,
      letter: variable
    };
  }
  
  // Check for equations with operations and equals sign
  else if (/[\+\-\*\/]/.test(expression) && /[=]/.test(expression)) {
    if (/[a-z]/.test(expression)) {
      const match = expression.match(/\b([a-z])(\^|\*\*)?(\d+)?\b/);
      const variable = match ? match[1] : "";
      
      return {
        type: "Solve the equation",
        letter: variable
      };
    } else {
      return {
        type: "Solve the equation",
        letter: ""
      };
    }
  }
  
  // Check for expressions with variables but no equals sign
  else if (/[a-z]/.test(expression)) {
    // Get unique variables
    const variables = [...new Set(expression.match(/[a-z]/g))];
    
    if (variables.length >= 2 && expression.includes('y') && expression.includes('x')) {
      return {
        type: "Two-variable equation",
        letter: ""
      };
    }
    
    return {
      type: `Solve for ${variables.join(", ")}`,
      letter: variables[0] || ""
    };
  }
  
  // Basic arithmetic operations without variables or equals sign
  else if (/[\+\-\*\/]/.test(expression) && !/[=]/.test(expression) && !/[a-z]/.test(expression)) {
    const operations = [];
    if (expression.includes("+")) operations.push("Addition");
    if (expression.includes("-")) operations.push("Subtraction");
    if (expression.includes("*")) operations.push("Multiplication");
    if (expression.includes("/")) operations.push("Division");
    
    return {
      type: `Calculate ${operations.join(", ")}`,
      letter: ""
    };
  }
  
  // Default case for unrecognized expressions
  return {
    type: "Expression analysis",
    letter: ""
  };
};

/**
 * Converts a standard mathematical expression to LaTeX format
 * @param {string} expression - The mathematical expression to convert
 * @returns {string} LaTeX formatted expression
 */
export const toLatex = (expression) => {
  if (!expression) return "";
  
  // Replace "**" with "^" for powers
  let latexExpression = expression.replace(/\*\*/g, "^");

  // Turn letters to lowercase 
  latexExpression = latexExpression.toLowerCase();

  // Replace "*" with LaTeX multiplication symbol (implicitly remove "*")
  latexExpression = latexExpression.replace(/\*/g, "");

  // Replace sqrt() with LaTeX square root syntax
  latexExpression = latexExpression.replace(/sqrt\(([^)]+)\)/g, "\\sqrt{$1}");

  // Replace divisions with \frac{}{} LaTeX syntax for fractions
  // First mark the beginning of fractions
  latexExpression = latexExpression.replace(/(?<![a-zA-Z0-9)])\/(?![a-zA-Z0-9(])/g, "\\frac{");

  // Use regex to add closing braces for fractions after each independent division
  latexExpression = latexExpression.replace(/(\d+|\(.+?\))\/(\d+|\(.+?\))/g, "\\frac{$1}{$2}");

  // Replace variables or numbers followed by "^" with curly braces for LaTeX power syntax
  latexExpression = latexExpression.replace(/(\w+)\^(\w+)/g, "$1^{ $2 }");
  
  // Handle special functions and notations
  latexExpression = latexExpression.replace(/sin\(/g, "\\sin(");
  latexExpression = latexExpression.replace(/cos\(/g, "\\cos(");
  latexExpression = latexExpression.replace(/tan\(/g, "\\tan(");
  latexExpression = latexExpression.replace(/log\(/g, "\\log(");
  latexExpression = latexExpression.replace(/ln\(/g, "\\ln(");
  latexExpression = latexExpression.replace(/lim/g, "\\lim");
  latexExpression = latexExpression.replace(/\\to/g, "\\to");
  
  return latexExpression;
};

const MATH_CONSTANTS = new Set(['e', 'E', 'pi', 'PI', 'i', 'tau', 'phi', 'Infinity', 'NaN']);

/**
 * Formats a single solution value for display.
 * Numeric values are rounded to 3 decimals; anything else (e.g. "sqrt(2)") is kept as-is.
 * @param {*} sol - Raw solution value
 * @returns {string}
 */
export const formatSolution = (sol) => {
  if (sol === null || sol === undefined) return "No solution";
  const num = typeof sol === 'number' ? sol : Number(sol);
  if (!Number.isFinite(num)) return String(sol);
  return Number.isInteger(num) ? num.toString() : num.toFixed(3);
};

/**
 * Lists the free variables of an expression (ignores function names and constants).
 * @param {string} expression
 * @returns {string[]}
 */
const getVariables = (expression) => {
  const names = parse(expression)
    .filter((node, path) => node.isSymbolNode && path !== 'fn')
    .map((node) => node.name)
    .filter((name) => !MATH_CONSTANTS.has(name));
  return [...new Set(names)];
};

/**
 * Locally solves a manually typed expression or single-variable equation.
 * Handles arithmetic expressions and linear/quadratic equations in one variable.
 * Returns an empty array when there is nothing to solve numerically
 * (e.g. y = f(x)), so the UI shows the equation itself and its graph.
 * @param {string} input - Equation without spaces, e.g. "2x+3=15"
 * @returns {string[]} Formatted solutions
 */
export const solveManualInput = (input) => {
  try {
    const sides = input.split('=');

    if (sides.length === 1) {
      if (getVariables(input).length > 0) return [];
      return [formatSolution(evaluate(input))];
    }

    if (sides.length !== 2) return [];

    const [lhs, rhs] = sides;
    const expression = `(${lhs})-(${rhs})`;
    const variables = getVariables(expression);
    if (variables.length !== 1) return [];

    const variable = variables[0];
    const compiled = compile(expression);
    const f = (value) => compiled.evaluate({ [variable]: value });
    const [f0, f1, f2, f3] = [f(0), f(1), f(2), f(3)];
    if (![f0, f1, f2, f3].every((v) => typeof v === 'number' && Number.isFinite(v))) return [];

    const EPS = 1e-9;
    const d1 = f1 - f0;
    const d2 = f2 - 2 * f1 + f0;
    const d3 = f3 - 3 * f2 + 3 * f1 - f0;

    // Linear: a*v + b = 0
    if (Math.abs(d2) < EPS && Math.abs(d3) < EPS) {
      if (Math.abs(d1) < EPS) {
        return [Math.abs(f0) < EPS ? "Infinitely many solutions" : "No solution"];
      }
      return [formatSolution(-f0 / d1)];
    }

    // Quadratic: a*v^2 + b*v + c = 0
    if (Math.abs(d3) < EPS) {
      const a = d2 / 2;
      const b = d1 - a;
      const c = f0;
      const discriminant = b * b - 4 * a * c;
      if (discriminant < -EPS) return ["No real solution"];
      if (Math.abs(discriminant) < EPS) return [formatSolution(-b / (2 * a))];
      const root = Math.sqrt(discriminant);
      return [formatSolution((-b - root) / (2 * a)), formatSolution((-b + root) / (2 * a))];
    }

    return [];
  } catch (error) {
    console.error("Error solving manual input:", error);
    return [];
  }
};
