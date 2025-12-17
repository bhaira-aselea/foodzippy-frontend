import { useState, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import RegistrationLanding from '../components/franchise/RegistrationLanding';
import RegistrationForm from '../components/franchise/RegistrationForm';
import { validateSection1, validateSection2, validateSection3, validateSection4, validateSection5, validateSection6, validateSection7 } from '../utils/sectionValidation';

export interface FormData {
  section1: {
    restaurantName: string;
    restaurantAddress: string;
    landmark: string;
    gstNumber: string;
    fssaiNumber: string;
    yearStarted: string;
    avgOrdersPerDay: string;
  };
  section2: {
    ownerName: string;
    ownerEmail: string;
    ownerMobile: string;
    additionalMobile: string;
  };
  section3: {
    primaryContactName: string;
    primaryContactMobile: string;
    alternateContactNumber: string;
    preferredOrderMethod: string;
    nextFollowUpDate: string;
  };
  section4: {
    documentSubmissionMethod: string;
  };
  section5: {
    accountHolderName: string;
    bankAccountNumber: string;
    bankName: string;
    ifscCode: string;
  };
  section6: {
    zomatoListed: string;
    zomatoMonths: string;
    swiggyListed: string;
    swiggyMonths: string;
  };
  section7: {
    remarks: string;
  };
}

type FormAction = 
  | { type: 'UPDATE_SECTION'; section: keyof FormData; data: any }
  | { type: 'RESET' };

const initialFormData: FormData = {
  section1: {
    restaurantName: '',
    restaurantAddress: '',
    landmark: '',
    gstNumber: '',
    fssaiNumber: '',
    yearStarted: '',
    avgOrdersPerDay: '',
  },
  section2: {
    ownerName: '',
    ownerEmail: '',
    ownerMobile: '',
    additionalMobile: '',
  },
  section3: {
    primaryContactName: '',
    primaryContactMobile: '',
    alternateContactNumber: '',
    preferredOrderMethod: '',
    nextFollowUpDate: '',
  },
  section4: {
    documentSubmissionMethod: '',
  },
  section5: {
    accountHolderName: '',
    bankAccountNumber: '',
    bankName: '',
    ifscCode: '',
  },
  section6: {
    zomatoListed: '',
    zomatoMonths: '',
    swiggyListed: '',
    swiggyMonths: '',
  },
  section7: {
    remarks: '',
  },
};

function formReducer(state: FormData, action: FormAction): FormData {
  switch (action.type) {
    case 'UPDATE_SECTION':
      return {
        ...state,
        [action.section]: action.data,
      };
    case 'RESET':
      return initialFormData;
    default:
      return state;
  }
}

function FranchiseRegistration() {
  const navigate = useNavigate();
  const [formData, dispatch] = useReducer(formReducer, initialFormData);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentSection, setCurrentSection] = useState(1);
  const [sectionErrors, setSectionErrors] = useState<{ [key: number]: any }>({});

  const handleStartRegistration = () => {
    setHasStarted(true);
  };

  const handleUpdateSection = (section: keyof FormData, data: any) => {
    dispatch({ type: 'UPDATE_SECTION', section, data });
  };

  const validateCurrentSection = (): boolean => {
    let errors = {};
    
    switch (currentSection) {
      case 1:
        errors = validateSection1(formData.section1);
        break;
      case 2:
        errors = validateSection2(formData.section2);
        break;
      case 3:
        errors = validateSection3(formData.section3);
        break;
      case 4:
        errors = validateSection4(formData.section4);
        break;
      case 5:
        errors = validateSection5(formData.section5);
        break;
      case 6:
        errors = validateSection6(formData.section6);
        break;
      case 7:
        errors = validateSection7(formData.section7);
        break;
      default:
        break;
    }

    const isValid = Object.keys(errors).length === 0;
    
    if (isValid) {
      setSectionErrors((prev) => {
        const updated = { ...prev };
        delete updated[currentSection];
        return updated;
      });
    } else {
      setSectionErrors((prev) => ({ ...prev, [currentSection]: errors }));
    }
    
    return isValid;
  };

  const handleNextSection = () => {
    const isValid = validateCurrentSection();
    
    if (isValid && currentSection < 7) {
      setCurrentSection((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousSection = () => {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    let allValid = true;
    const allErrors: { [key: number]: any } = {};

    for (let i = 1; i <= 7; i++) {
      let errors = {};
      switch (i) {
        case 1:
          errors = validateSection1(formData.section1);
          break;
        case 2:
          errors = validateSection2(formData.section2);
          break;
        case 3:
          errors = validateSection3(formData.section3);
          break;
        case 4:
          errors = validateSection4(formData.section4);
          break;
        case 5:
          errors = validateSection5(formData.section5);
          break;
        case 6:
          errors = validateSection6(formData.section6);
          break;
        case 7:
          errors = validateSection7(formData.section7);
          break;
        default:
          break;
      }
      if (Object.keys(errors).length > 0) {
        allValid = false;
        allErrors[i] = errors;
      }
    }

    if (!allValid) {
      setSectionErrors(allErrors);
      const firstErrorSection = Object.keys(allErrors)[0];
      setCurrentSection(parseInt(firstErrorSection));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    console.log('=== FRANCHISE REGISTRATION SUBMISSION ===');
    console.log(JSON.stringify(formData, null, 2));
    console.log('==========================================');
    
    alert('Registration submitted successfully! Check console for details.');
    navigate('/');
  };

  if (!hasStarted) {
    return <RegistrationLanding onStart={handleStartRegistration} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header with back button */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ChevronLeft size={24} />
            <span className="font-medium">Back</span>
          </button>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-500">
              Step {currentSection} of 7
            </p>
          </div>
          <div className="w-24" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-3">
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentSection / 7) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <RegistrationForm
          currentSection={currentSection}
          formData={formData}
          onUpdateSection={handleUpdateSection}
          onNext={handleNextSection}
          onPrevious={handlePreviousSection}
          onSubmit={handleSubmit}
          sectionErrors={sectionErrors}
        />
      </div>
    </div>
  );
}

export default FranchiseRegistration;
