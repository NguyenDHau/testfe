import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { updatePreferences, setStepValidation } from "../../store/formSlice";
import { Preferences } from "../../types/form";

const schema = yup.object({
  interests: yup
    .array()
    .of(yup.string().required())
    .min(1, "Please select at least one interest")
    .default([]),
  newsletter: yup.boolean().default(false),
  notifications: yup.boolean().default(false),
  preferredContact: yup
    .string()
    .required("Please select preferred contact method"),
  comments: yup
    .string()
    .default("")
    .max(500, "Comments must be less than 500 characters"),
});

const interestOptions = [
  "Travel & Tourism",
  "Adventure Sports",
  "Cultural Experiences",
  "Food & Dining",
  "Photography",
  "Nature & Wildlife",
  "History & Museums",
  "Shopping",
  "Nightlife",
  "Wellness & Spa",
];

const Step3Preferences: React.FC = () => {
  const dispatch = useDispatch();
  const preferences = useSelector(
    (state: RootState) => state.form.formData.preferences
  );

  const {
    register,
    control,
    formState: { errors, isValid },
    watch,
  } = useForm<Preferences>({
    resolver: yupResolver(schema),
    defaultValues: preferences,
    mode: "onChange",
  });

  const watchedValues = watch();

  useEffect(() => {
    dispatch(setStepValidation({ step: 3, isValid }));
  }, [isValid, dispatch]);

  useEffect(() => {
    const subscription = watch((value) => {
      dispatch(updatePreferences(value as Preferences));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Preferences & Interests
      </h2>

      <form className="space-y-6">
        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Interests * (Select at least one)
          </label>
          <Controller
            name="interests"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                {interestOptions.map((interest) => (
                  <label
                    key={interest}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={interest}
                      checked={field.value?.includes(interest) || false}
                      onChange={(e) => {
                        const currentInterests = field.value || [];
                        if (e.target.checked) {
                          field.onChange([...currentInterests, interest]);
                        } else {
                          field.onChange(
                            currentInterests.filter((item) => item !== interest)
                          );
                        }
                      }}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{interest}</span>
                  </label>
                ))}
              </div>
            )}
          />
          {errors.interests && (
            <p className="mt-1 text-sm text-red-600">
              {errors.interests.message}
            </p>
          )}
        </div>

        {/* Communication Preferences */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Communication Preferences
          </h3>

          <div className="space-y-4">
            {/* Newsletter */}
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                {...register("newsletter")}
                type="checkbox"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Subscribe to Newsletter
                </span>
                <p className="text-xs text-gray-500">
                  Receive updates about new destinations and offers
                </p>
              </div>
            </label>

            {/* Notifications */}
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                {...register("notifications")}
                type="checkbox"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Push Notifications
                </span>
                <p className="text-xs text-gray-500">
                  Get notified about booking confirmations and updates
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Preferred Contact Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferred Contact Method *
          </label>
          <div className="space-y-2">
            {[
              {
                value: "email",
                label: "Email",
                description: "Receive communications via email",
              },
              {
                value: "phone",
                label: "Phone",
                description: "Receive calls for important updates",
              },
              {
                value: "mail",
                label: "Mail",
                description: "Receive physical mail communications",
              },
            ].map((option) => (
              <label
                key={option.value}
                className="flex items-start space-x-3 cursor-pointer"
              >
                <input
                  {...register("preferredContact")}
                  type="radio"
                  value={option.value}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    {option.label}
                  </span>
                  <p className="text-xs text-gray-500">{option.description}</p>
                </div>
              </label>
            ))}
          </div>
          {errors.preferredContact && (
            <p className="mt-1 text-sm text-red-600">
              {errors.preferredContact.message}
            </p>
          )}
        </div>

        {/* Comments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Comments
          </label>
          <textarea
            {...register("comments")}
            rows={4}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.comments ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Any additional information or special requests..."
          />
          {errors.comments && (
            <p className="mt-1 text-sm text-red-600">
              {errors.comments.message}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {watchedValues.comments?.length || 0}/500 characters
          </p>
        </div>
      </form>
    </div>
  );
};

export default Step3Preferences;
