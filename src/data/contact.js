export const contactInfo = {
  email: "shivam.yadav@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  availability: "Available for opportunities",
  responseTime: "Usually responds within 24 hours"
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/shivamyadavv",
    icon: "FaGithub",
    color: "hover:text-gray-900 dark:hover:text-gray-100",
    description: "View my code repositories and contributions"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/shivamyadavv",
    icon: "FaLinkedin",
    color: "hover:text-blue-600 dark:hover:text-blue-400",
    description: "Connect with me professionally"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/shivamyadavv",
    icon: "FaTwitter",
    color: "hover:text-blue-400 dark:hover:text-blue-300",
    description: "Follow my thoughts on AI/ML and tech"
  },
  {
    name: "Email",
    url: "mailto:shivam.yadav@example.com",
    icon: "FaEnvelope",
    color: "hover:text-red-600 dark:hover:text-red-400",
    description: "Send me a direct message"
  },
  {
    name: "Medium",
    url: "https://medium.com/@shivamyadavv",
    icon: "FaMedium",
    color: "hover:text-green-600 dark:hover:text-green-400",
    description: "Read my technical articles and blogs"
  },
  {
    name: "Portfolio",
    url: "https://shivamyadav.dev",
    icon: "FaGlobe",
    color: "hover:text-purple-600 dark:hover:text-purple-400",
    description: "Visit my personal website"
  }
];

export const contactMethods = [
  {
    icon: "FaEnvelope",
    title: "Email Me",
    description: "For project inquiries, collaborations, or general questions",
    action: "Send Email",
    href: "mailto:shivam.yadav@example.com",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30"
  },
  {
    icon: "FaLinkedin",
    title: "LinkedIn",
    description: "Professional networking and career opportunities",
    action: "Connect",
    href: "https://linkedin.com/in/shivamyadavv",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30"
  },
  {
    icon: "FaGithub",
    title: "GitHub",
    description: "View my code repositories and open source contributions",
    action: "View Code",
    href: "https://github.com/shivamyadavv",
    color: "text-gray-900 dark:text-gray-100",
    bgColor: "bg-gray-100 dark:bg-gray-900/30"
  }
];

export const formFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
    validation: {
      minLength: 2,
      message: "Name must be at least 2 characters long"
    }
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email address",
    required: true,
    validation: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address"
    }
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What's this about?",
    required: true,
    validation: {
      minLength: 5,
      message: "Subject must be at least 5 characters long"
    }
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell me about your project, opportunity, or just say hello!",
    required: true,
    validation: {
      minLength: 10,
      message: "Message must be at least 10 characters long"
    }
  }
];
