import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import {
  nextStep,
  previousStep,
  resetForm,
  submitForm,
} from "../../store/formSlice";
import ProgressBar from "./ProgressBar";
import Step1PersonalInfo from "./Step1PersonalInfo";
import Step2ContactInfo from "./Step2ContactInfo";
import Step3Preferences from "./Step3Preferences";
import PDFPreview from "./PDFPreview";

const MultiStepFormContainer: React.FC = () => {
  const dispatch = useDispatch();
  const { currentStep, stepValidation, isSubmitted } = useSelector(
    (state: RootState) => state.form
  );

  const handleNext = () => {
    if (stepValidation[currentStep - 1]) {
      dispatch(nextStep());
    }
  };

  const handlePrevious = () => {
    dispatch(previousStep());
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Are you sure you want to reset the entire form? All data will be lost."
      )
    ) {
      dispatch(resetForm());
    }
  };

  const handleSubmit = () => {
    if (stepValidation.every(Boolean)) {
      dispatch(submitForm());
      alert("Form submitted successfully! You can now download the PDF.");
    } else {
      alert("Please complete all steps before submitting.");
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo />;
      case 2:
        return <Step2ContactInfo />;
      case 3:
        return <Step3Preferences />;
      default:
        return <Step1PersonalInfo />;
    }
  };

  const canProceed = stepValidation[currentStep - 1];
  const isLastStep = currentStep === 3;
  const allStepsValid = stepValidation.every(Boolean);

  return (
    <div className="min-h-screen bg-gray-50 py-8 pr-4 lg:pr-64">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 pt-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Multi-Step Form
          </h1>
          <p className="text-lg text-gray-600">
            Complete all steps to submit your information
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Current Step */}
            {renderCurrentStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center p-6 bg-white rounded-lg shadow-lg">
              <div className="flex space-x-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    currentStep === 1
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-gray-600 text-white hover:bg-gray-700"
                  }`}
                >
                  Previous
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Reset Form
                </button>
              </div>

              <div className="flex space-x-4">
                {!isLastStep ? (
                  <button
                    onClick={handleNext}
                    disabled={!canProceed}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                      canProceed
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!allStepsValid || isSubmitted}
                    className={`px-8 py-2 rounded-lg font-medium transition-colors ${
                      allStepsValid && !isSubmitted
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {isSubmitted ? "Submitted" : "Submit Form"}
                  </button>
                )}
              </div>
            </div>

            {/* Validation Summary */}
            <div className="p-4 bg-white rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Form Status
              </h3>
              <div className="space-y-2">
                {["Personal Info", "Contact Info", "Preferences"].map(
                  (stepName, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-600">{stepName}</span>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            stepValidation[index]
                              ? "bg-green-500"
                              : index === currentStep - 1
                              ? "bg-yellow-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <span
                          className={`text-sm font-medium ${
                            stepValidation[index]
                              ? "text-green-600"
                              : index === currentStep - 1
                              ? "text-yellow-600"
                              : "text-gray-500"
                          }`}
                        >
                          {stepValidation[index]
                            ? "Complete"
                            : index === currentStep - 1
                            ? "In Progress"
                            : "Pending"}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* PDF Preview Section */}
          <div className="lg:sticky lg:top-8">
            <PDFPreview />
          </div>
        </div>

        {/* Success Message */}
        {isSubmitted && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <svg
                className="w-6 h-6 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-green-800">
                  Form Submitted Successfully!
                </h3>
                <p className="text-green-700">
                  Your information has been saved. You can download the PDF
                  preview using the button above.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepFormContainer;
