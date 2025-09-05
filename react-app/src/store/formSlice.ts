import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FormState, PersonalInfo, ContactInfo, Preferences } from '../types/form';

const initialState: FormState = {
  currentStep: 1,
  formData: {
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
    },
    contactInfo: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      emergencyContact: '',
      emergencyPhone: '',
    },
    preferences: {
      interests: [],
      newsletter: false,
      notifications: false,
      preferredContact: 'email',
      comments: '',
    },
  },
  stepValidation: [false, false, false],
  isSubmitted: false,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    updatePersonalInfo: (state, action: PayloadAction<PersonalInfo>) => {
      state.formData.personalInfo = action.payload;
    },
    updateContactInfo: (state, action: PayloadAction<ContactInfo>) => {
      state.formData.contactInfo = action.payload;
    },
    updatePreferences: (state, action: PayloadAction<Preferences>) => {
      state.formData.preferences = action.payload;
    },
    setStepValidation: (state, action: PayloadAction<{ step: number; isValid: boolean }>) => {
      state.stepValidation[action.payload.step - 1] = action.payload.isValid;
    },
    resetForm: (state) => {
      return initialState;
    },
    submitForm: (state) => {
      state.isSubmitted = true;
    },
    nextStep: (state) => {
      if (state.currentStep < 3) {
        state.currentStep += 1;
      }
    },
    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
  },
});

export const {
  setCurrentStep,
  updatePersonalInfo,
  updateContactInfo,
  updatePreferences,
  setStepValidation,
  resetForm,
  submitForm,
  nextStep,
  previousStep,
} = formSlice.actions;

export default formSlice.reducer;
