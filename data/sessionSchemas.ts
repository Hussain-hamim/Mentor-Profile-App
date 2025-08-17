export interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'multiselect' | 'date' | 'time' | 'number' | 'file';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}

export interface SessionSchema {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  icon: string;
  fields: FormField[];
}

export const sessionSchemas: SessionSchema[] = [
  {
    id: 'career-consultation',
    title: 'Career Consultation',
    description: 'Get personalized career advice and guidance for your professional growth',
    duration: '60 min',
    price: '$150',
    icon: '💼',
    fields: [
      {
        id: 'fullName',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'your.email@example.com',
        required: true,
      },
      {
        id: 'phone',
        type: 'phone',
        label: 'Phone Number',
        placeholder: '+1 (555) 123-4567',
        required: true,
      },
      {
        id: 'currentRole',
        type: 'text',
        label: 'Current Role/Position',
        placeholder: 'e.g., Software Engineer, Student',
        required: true,
      },
      {
        id: 'experience',
        type: 'select',
        label: 'Years of Experience',
        required: true,
        options: ['0-1 years', '2-5 years', '6-10 years', '10+ years'],
      },
      {
        id: 'careerGoals',
        type: 'textarea',
        label: 'Career Goals & Challenges',
        placeholder: 'Describe your career aspirations and current challenges...',
        required: true,
      },
      {
        id: 'industries',
        type: 'multiselect',
        label: 'Industries of Interest',
        required: false,
        options: ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Design', 'Other'],
      },
      {
        id: 'preferredDate',
        type: 'date',
        label: 'Preferred Date',
        required: true,
      },
      {
        id: 'preferredTime',
        type: 'time',
        label: 'Preferred Time',
        required: true,
      },
      {
        id: 'resume',
        type: 'file',
        label: 'Upload Resume (Optional)',
        required: false,
      },
    ],
  },
  {
    id: 'tech-interview-prep',
    title: 'Tech Interview Prep',
    description: 'Master technical interviews with coding practice and system design sessions',
    duration: '90 min',
    price: '$200',
    icon: '💻',
    fields: [
      {
        id: 'fullName',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'your.email@example.com',
        required: true,
      },
      {
        id: 'programmingLanguages',
        type: 'multiselect',
        label: 'Programming Languages',
        required: true,
        options: ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'Swift', 'Kotlin'],
      },
      {
        id: 'interviewType',
        type: 'select',
        label: 'Interview Focus',
        required: true,
        options: ['Coding Algorithms', 'System Design', 'Behavioral', 'Full Mock Interview'],
      },
      {
        id: 'experienceLevel',
        type: 'select',
        label: 'Experience Level',
        required: true,
        options: ['Entry Level (0-2 years)', 'Mid Level (3-5 years)', 'Senior Level (6+ years)'],
      },
      {
        id: 'targetCompanies',
        type: 'textarea',
        label: 'Target Companies',
        placeholder: 'List companies you\'re targeting (e.g., Google, Apple, Meta)...',
        required: false,
      },
      {
        id: 'specificTopics',
        type: 'textarea',
        label: 'Specific Topics to Cover',
        placeholder: 'Any specific algorithms, data structures, or topics you want to focus on...',
        required: false,
      },
      {
        id: 'preferredDate',
        type: 'date',
        label: 'Preferred Date',
        required: true,
      },
      {
        id: 'preferredTime',
        type: 'time',
        label: 'Preferred Time',
        required: true,
      },
    ],
  },
  {
    id: 'portfolio-review',
    title: 'Portfolio Review',
    description: 'Get detailed feedback on your portfolio and recommendations for improvement',
    duration: '45 min',
    price: '$100',
    icon: '🎨',
    fields: [
      {
        id: 'fullName',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'your.email@example.com',
        required: true,
      },
      {
        id: 'portfolioUrl',
        type: 'text',
        label: 'Portfolio URL',
        placeholder: 'https://yourportfolio.com',
        required: true,
        validation: {
          pattern: '^https?://.+',
          message: 'Please enter a valid URL starting with http:// or https://',
        },
      },
      {
        id: 'profession',
        type: 'select',
        label: 'Your Profession',
        required: true,
        options: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Designer', 'Data Scientist', 'Product Manager', 'Other'],
      },
      {
        id: 'portfolioType',
        type: 'select',
        label: 'Portfolio Type',
        required: true,
        options: ['Personal Website', 'GitHub Repository', 'Behance/Dribbble', 'LinkedIn Portfolio', 'Other Platform'],
      },
      {
        id: 'specificFeedback',
        type: 'textarea',
        label: 'What specific feedback are you looking for?',
        placeholder: 'e.g., Design improvements, technical skills showcase, project descriptions...',
        required: true,
      },
      {
        id: 'careerStage',
        type: 'select',
        label: 'Career Stage',
        required: true,
        options: ['Student/Recent Graduate', 'Career Changer', 'Junior Professional', 'Mid-Level Professional'],
      },
      {
        id: 'preferredDate',
        type: 'date',
        label: 'Preferred Date',
        required: true,
      },
      {
        id: 'preferredTime',
        type: 'time',
        label: 'Preferred Time',
        required: true,
      },
      {
        id: 'additionalFiles',
        type: 'file',
        label: 'Additional Portfolio Files (Optional)',
        required: false,
      },
    ],
  },
  {
    id: 'startup-strategy',
    title: 'Startup Strategy Session',
    description: 'Strategic guidance for your startup journey and business development',
    duration: '75 min',
    price: '$250',
    icon: '🚀',
    fields: [
      {
        id: 'fullName',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        required: true,
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'your.email@example.com',
        required: true,
      },
      {
        id: 'companyName',
        type: 'text',
        label: 'Company/Startup Name',
        placeholder: 'Your startup name',
        required: true,
      },
      {
        id: 'startupStage',
        type: 'select',
        label: 'Startup Stage',
        required: true,
        options: ['Idea Stage', 'MVP Development', 'Early Traction', 'Scaling', 'Fundraising'],
      },
      {
        id: 'industry',
        type: 'select',
        label: 'Industry',
        required: true,
        options: ['SaaS/Technology', 'E-commerce', 'FinTech', 'HealthTech', 'EdTech', 'Entertainment', 'Other'],
      },
      {
        id: 'teamSize',
        type: 'number',
        label: 'Team Size',
        placeholder: 'Number of team members',
        required: true,
        validation: {
          min: 1,
          max: 100,
        },
      },
      {
        id: 'businessModel',
        type: 'textarea',
        label: 'Business Model Description',
        placeholder: 'Briefly describe how your startup makes money...',
        required: true,
      },
      {
        id: 'challenges',
        type: 'multiselect',
        label: 'Current Challenges',
        required: true,
        options: ['Product Development', 'Marketing & Customer Acquisition', 'Fundraising', 'Team Building', 'Business Strategy', 'Technical Architecture'],
      },
      {
        id: 'funding',
        type: 'select',
        label: 'Funding Status',
        required: false,
        options: ['Bootstrapped', 'Angel Investment', 'Seed Round', 'Series A+', 'Looking for Investment'],
      },
      {
        id: 'preferredDate',
        type: 'date',
        label: 'Preferred Date',
        required: true,
      },
      {
        id: 'preferredTime',
        type: 'time',
        label: 'Preferred Time',
        required: true,
      },
    ],
  },
];