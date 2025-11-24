import React, { useState } from 'react';
import { Delete } from 'lucide-react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(String(inputValue));
    } else if (operator) {
      const currentValue = prevValue ? parseFloat(prevValue) : 0;
      const newValue = calculate(currentValue, inputValue, operator);
      setPrevValue(String(newValue));
      setDisplay(String(newValue));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (prev: number, next: number, op: string) => {
    switch (op) {
      case '+': return prev + next;
      case '-': return prev - next;
      case '*': return prev * next;
      case '/': return prev / next;
      default: return next;
    }
  };

  const reset = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const backspace = () => {
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const btnClass = "flex items-center justify-center rounded hover:bg-slate-100 transition-colors text-sm font-medium text-slate-800";
  const opClass = "flex items-center justify-center rounded hover:bg-blue-100 text-blue-600 transition-colors text-sm font-medium";
  const equalsClass = "flex items-center justify-center rounded bg-blue-500 hover:bg-blue-600 text-white transition-colors text-sm font-medium";

  return (
    <div className="flex flex-col h-full bg-[#f3f3f3]">
      <div className="h-24 flex items-end justify-end px-4 py-2 text-4xl font-light text-slate-800 select-all overflow-hidden">
        {display}
      </div>
      
      <div className="grid grid-cols-4 gap-1 p-1 flex-1">
        <button onClick={reset} className={btnClass}>CE</button>
        <button onClick={() => setDisplay('0')} className={btnClass}>C</button>
        <button onClick={backspace} className={btnClass}><Delete size={16}/></button>
        <button onClick={() => performOperation('/')} className={opClass}>÷</button>

        <button onClick={() => inputDigit('7')} className={`${btnClass} bg-white`}>7</button>
        <button onClick={() => inputDigit('8')} className={`${btnClass} bg-white`}>8</button>
        <button onClick={() => inputDigit('9')} className={`${btnClass} bg-white`}>9</button>
        <button onClick={() => performOperation('*')} className={opClass}>×</button>

        <button onClick={() => inputDigit('4')} className={`${btnClass} bg-white`}>4</button>
        <button onClick={() => inputDigit('5')} className={`${btnClass} bg-white`}>5</button>
        <button onClick={() => inputDigit('6')} className={`${btnClass} bg-white`}>6</button>
        <button onClick={() => performOperation('-')} className={opClass}>-</button>

        <button onClick={() => inputDigit('1')} className={`${btnClass} bg-white`}>1</button>
        <button onClick={() => inputDigit('2')} className={`${btnClass} bg-white`}>2</button>
        <button onClick={() => inputDigit('3')} className={`${btnClass} bg-white`}>3</button>
        <button onClick={() => performOperation('+')} className={opClass}>+</button>

        <button onClick={() => inputDigit('0')} className={`${btnClass} bg-white col-span-2`}>0</button>
        <button onClick={() => inputDigit('.')} className={`${btnClass} bg-white`}>.</button>
        <button onClick={() => performOperation('=')} className={equalsClass}>=</button>
      </div>
    </div>
  );
};
