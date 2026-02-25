import React, { useState } from 'react';
import Input from './Input';
import PreviewFiles from './PreviewFiles';
import ProcessedResults from './ProcessedResults';
import Dashboard from './Dashboard';

function generateSessionId() {
  return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [sessionId] = useState(() => generateSessionId());
  const [calculationResult, setCalculationResult] = useState(null);

  console.log('🆔 Session ID:', sessionId);
  if (calculationResult) {
    console.log('📊 Calculation Result Loaded:', calculationResult.summary);
  }

  return (
    <div className="w-full min-h-screen bg-white">
      {currentStep === 1 && <Input onNext={() => setCurrentStep(2)} />}
      {currentStep === 2 && (
        <PreviewFiles 
          sessionId={sessionId}
          onNext={() => setCurrentStep(3)}
          onBack={() => setCurrentStep(1)}
          onCalculationComplete={(result) => {
            console.log('✅ Calculation completed:', result);
            setCalculationResult(result);
          }}
        />
      )}
      {currentStep === 3 && (
        <ProcessedResults 
          sessionId={sessionId}
          calculationResult={calculationResult}
          onNext={() => setCurrentStep(4)} 
          onBack={() => setCurrentStep(2)} 
        />
      )}
      {currentStep === 4 && (
        <Dashboard 
          sessionId={sessionId}
          calculationResult={calculationResult}
          onBack={() => setCurrentStep(3)} 
        />
      )}
    </div>
  );
}