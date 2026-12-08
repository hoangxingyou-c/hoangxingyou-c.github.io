// The one place for contact details and files. Change them here and the whole page follows.

export interface Photo {
  /** A file placed in /public, for example "charles.jpg". */
  src: string;
  /** Describe the photo in a few words for screen readers. */
  alt: string;
}

const base = import.meta.env.BASE_URL;

export const site = {
  name: 'Charles Hoang',
  role: 'Software Engineer II',
  employer: 'Microsoft Advertising',
  location: 'Edmonton, Alberta',

  // Contact. These are the address and profile printed on the resume.
  email: 'choang1@ualberta.ca',
  linkedin: {
    url: 'https://www.linkedin.com/in/charles-hoang-786376157/',
    label: 'LinkedIn',
  },

  resume: {
    href: `${base}Charles-Hoang-Resume.pdf`,
    label: 'Resume (PDF)',
  },

  // OPTIONAL PHOTO SLOT. Leave as null and the page is complete without it.
  // To add a photo: put the file in /public and set, for example,
  //   photo: { src: 'charles.jpg', alt: 'Charles Hoang' }
  // It appears beside the contact details, cropped to a 4:5 portrait.
  photo: null as Photo | null,
};

export const asset = (file: string) => `${base}${file}`;
