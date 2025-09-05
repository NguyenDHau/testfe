import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const ProgressBar: React.FC = () => {
  const { currentStep, stepValidation } = useSelector((state: RootState) => state.form);

  const steps = [
    { number: 1, title: 'Personal Info', description: 'Basic information' },
    { number: 2, title: 'Contact Info', description: 'Address & emergency contact' },
    { number: 3, title: 'Preferences', description: 'Interests & communication' },
  ];

  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < currentStep) {
      return stepValidation[stepNumber - 1] ? 'completed' : 'error';
    } else if (stepNumber === currentStep) {
      return 'current';
    } else {
      return 'upcoming';
    }
  };

  const getStepClasses = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white border-green-500';
      case 'current':
        return 'bg-blue-500 text-white border-blue-500';
      case 'error':
        return 'bg-red-500 text-white border-red-500';
      default:
        return 'bg-gray-200 text-gray-600 border-gray-300';
    }
  };

  const getConnectorClasses = (stepNumber: number) => {
    const status = getStepStatus(stepNumber);
    if (status === 'completed') {
      return 'bg-green-500';
    } else if (status === 'current' && stepValidation[stepNumber - 1]) {
      return 'bg-blue-500';
    } else {
      return 'bg-gray-300';
    }
  };

  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">
            Step {currentStep} of {steps.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-in-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between items-center">
        {steps.map((step, index) => {
          const status = getStepStatus(step.number);
          const isLast = index === steps.length - 1;

          return (
            <div key={step.number} className="flex items-center flex-1">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-semibold text-sm transition-all duration-200 ${getStepClasses(
                    status
                  )}`}
                >
                  {status === 'completed' ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : status === 'error' ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>

                {/* Step Info */}
                <div className="mt-2 text-center">
                  <div
                    className={`text-sm font-medium ${
                      status === 'current'
                        ? 'text-blue-600'
                        : status === 'completed'
                        ? 'text-green-600'
                        : status === 'error'
                        ? 'text-red-600'
                        : 'text-gray-500'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{step.description}</div>
                </div>
              </div>

              {/* Connector Line */}
              {!isLast && (
                <div className="flex-1 mx-4">
                  <div
                    className={`h-1 rounded transition-all duration-300 ${getConnectorClasses(
                      step.number
                    )}`}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {steps[currentStep - 1].title}
            </h3>
            <p className="text-sm text-gray-600">{steps[currentStep - 1].description}</p>
          </div>
          <div className="flex space-x-2">
            {stepValidation.map((isValid, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index < currentStep - 1
                    ? isValid
                      ? 'bg-green-500'
                      : 'bg-red-500'
                    : index === currentStep - 1
                    ? isValid
                      ? 'bg-blue-500'
                      : 'bg-yellow-500'
                    : 'bg-gray-300'
                }`}
                title={`Step ${index + 1}: ${isValid ? 'Valid' : 'Invalid'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
