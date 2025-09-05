import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { updateContactInfo, setStepValidation } from "../../store/formSlice";
import { ContactInfo } from "../../types/form";

const schema = yup.object({
  address: yup
    .string()
    .required("Address is required")
    .min(10, "Address must be at least 10 characters"),
  city: yup
    .string()
    .required("City is required")
    .min(2, "Minimum 2 characters"),
  state: yup
    .string()
    .required("State is required")
    .min(2, "Minimum 2 characters"),
  zipCode: yup
    .string()
    .required("ZIP code is required")
    .matches(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format"),
  country: yup.string().required("Country is required"),
  emergencyContact: yup
    .string()
    .required("Emergency contact name is required")
    .min(2, "Minimum 2 characters"),
  emergencyPhone: yup
    .string()
    .required("Emergency contact phone is required")
    .matches(/^\+?[\d\s-()]+$/, "Invalid phone format"),
});

const Step2ContactInfo: React.FC = () => {
  const dispatch = useDispatch();
  const contactInfo = useSelector(
    (state: RootState) => state.form.formData.contactInfo
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<ContactInfo>({
    resolver: yupResolver(schema),
    defaultValues: contactInfo,
    mode: "onChange",
  });

  useEffect(() => {
    dispatch(setStepValidation({ step: 2, isValid }));
  }, [isValid, dispatch]);

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updateContactInfo(value as ContactInfo));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Contact Information
      </h2>

      <form className="space-y-6">
        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Street Address *
          </label>
          <input
            {...register("address")}
            type="text"
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.address ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your street address"
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">
              {errors.address.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              {...register("city")}
              type="text"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.city ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your city"
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State/Province *
            </label>
            <input
              {...register("state")}
              type="text"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.state ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your state"
            />
            {errors.state && (
              <p className="mt-1 text-sm text-red-600">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ZIP Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ZIP Code *
            </label>
            <input
              {...register("zipCode")}
              type="text"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.zipCode ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="12345 or 12345-6789"
            />
            {errors.zipCode && (
              <p className="mt-1 text-sm text-red-600">
                {errors.zipCode.message}
              </p>
            )}
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country *
            </label>
            <select
              {...register("country")}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.country ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
              <option value="DE">Germany</option>
              <option value="FR">France</option>
              <option value="JP">Japan</option>
              <option value="VN">Vietnam</option>
              <option value="other">Other</option>
            </select>
            {errors.country && (
              <p className="mt-1 text-sm text-red-600">
                {errors.country.message}
              </p>
            )}
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Emergency Contact
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Emergency Contact Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Emergency Contact Name *
              </label>
              <input
                {...register("emergencyContact")}
                type="text"
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.emergencyContact ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter emergency contact name"
              />
              {errors.emergencyContact && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.emergencyContact.message}
                </p>
              )}
            </div>

            {/* Emergency Contact Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Emergency Contact Phone *
              </label>
              <input
                {...register("emergencyPhone")}
                type="tel"
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.emergencyPhone ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter emergency contact phone"
              />
              {errors.emergencyPhone && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.emergencyPhone.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Step2ContactInfo;
