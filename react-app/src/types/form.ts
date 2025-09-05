export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
}

export interface ContactInfo {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface Preferences {
  interests: string[];
  newsletter: boolean;
  notifications: boolean;
  preferredContact: string;
  comments: string;
}

export interface FormData {
  personalInfo: PersonalInfo;
  contactInfo: ContactInfo;
  preferences: Preferences;
}

export interface FormState {
  currentStep: number;
  formData: FormData;
  stepValidation: boolean[];
  isSubmitted: boolean;
}
