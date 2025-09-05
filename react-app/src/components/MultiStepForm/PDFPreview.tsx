import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const PDFPreview: React.FC = () => {
  const { formData, isSubmitted } = useSelector(
    (state: RootState) => state.form
  );
  const previewRef = useRef<HTMLDivElement>(null);

  const generatePDF = async () => {
    if (!previewRef.current) return;

    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 30;

      pdf.addImage(
        imgData,
        "PNG",
        imgX,
        imgY,
        imgWidth * ratio,
        imgHeight * ratio
      );
      pdf.save("form-submission.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "Not provided";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatPhone = (phone: string) => {
    if (!phone) return "Not provided";
    // Simple phone formatting
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(
        6
      )}`;
    }
    return phone;
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Form Preview</h2>
        <button
          onClick={generatePDF}
          disabled={!isSubmitted}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            isSubmitted
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Download PDF
        </button>
      </div>

      <div
        ref={previewRef}
        className="bg-white border border-gray-300 rounded-lg p-8 shadow-lg"
        style={{ minHeight: "800px" }}
      >
        {/* Header */}
        <div className="text-center mb-8 border-b pb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Form Submission
          </h1>
          <p className="text-gray-600">
            Generated on{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Personal Information */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
            Personal Information
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                First Name
              </label>
              <p className="text-gray-800">
                {formData.personalInfo.firstName || "Not provided"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Last Name
              </label>
              <p className="text-gray-800">
                {formData.personalInfo.lastName || "Not provided"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <p className="text-gray-800">
                {formData.personalInfo.email || "Not provided"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Phone
              </label>
              <p className="text-gray-800">
                {formatPhone(formData.personalInfo.phone)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Date of Birth
              </label>
              <p className="text-gray-800">
                {formatDate(formData.personalInfo.dateOfBirth)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Gender
              </label>
              <p className="text-gray-800 capitalize">
                {formData.personalInfo.gender || "Not provided"}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
            Contact Information
          </h2>
          <div className="grid grid-cols-1 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Address
              </label>
              <p className="text-gray-800">
                {formData.contactInfo.address || "Not provided"}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  City
                </label>
                <p className="text-gray-800">
                  {formData.contactInfo.city || "Not provided"}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  State
                </label>
                <p className="text-gray-800">
                  {formData.contactInfo.state || "Not provided"}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  ZIP Code
                </label>
                <p className="text-gray-800">
                  {formData.contactInfo.zipCode || "Not provided"}
                </p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Country
              </label>
              <p className="text-gray-800">
                {formData.contactInfo.country || "Not provided"}
              </p>
            </div>
          </div>

          <h3 className="text-lg font-medium text-gray-800 mb-3">
            Emergency Contact
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Name
              </label>
              <p className="text-gray-800">
                {formData.contactInfo.emergencyContact || "Not provided"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Phone
              </label>
              <p className="text-gray-800">
                {formatPhone(formData.contactInfo.emergencyPhone)}
              </p>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
            Preferences & Interests
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Interests
            </label>
            {formData.preferences.interests.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {formData.preferences.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-800">No interests selected</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Newsletter
              </label>
              <p className="text-gray-800">
                {formData.preferences.newsletter
                  ? "Subscribed"
                  : "Not subscribed"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Notifications
              </label>
              <p className="text-gray-800">
                {formData.preferences.notifications ? "Enabled" : "Disabled"}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Preferred Contact Method
            </label>
            <p className="text-gray-800 capitalize">
              {formData.preferences.preferredContact || "Not specified"}
            </p>
          </div>

          {formData.preferences.comments && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Comments
              </label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded border">
                {formData.preferences.comments}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 border-t pt-4">
          <p>
            This document was generated automatically from the form submission.
          </p>
          <p>© 2025 Multi-Step Form Application</p>
        </div>
      </div>
    </div>
  );
};

export default PDFPreview;
