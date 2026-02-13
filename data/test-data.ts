export type UserInformation = {
  title: 'Mr.' | 'Mrs.';
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  dayOfBirth: string;
  monthOfBirth: string;
  yearOfBirth: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

export type ContactUsInformation = {
  name: string;
  email: string;
  subject: string;
  message: string;
  filePath: string;
}

export const TEST_DATA = {
  userInformation: <UserInformation>{
    title: 'Mr.',
    firstName: 'John',
    lastName: 'Smith',
    email: `johnsmith${Date.now()}@example.com`,
    password: 'Password123!',
    dayOfBirth: '1',
    monthOfBirth: 'June',
    yearOfBirth: '1990',
    address: '1000 Chopper Cir',
    country: 'United States',
    state: 'Colorado',
    city: 'Denver',
    zipcode: '80204',
    mobileNumber: '9707267911',
  },
  products: {
    menTshirt: {
      title: 'Men Tshirt',
      price: 'Rs. 400',
    },
    winterTop: {
      title: 'Winter Top',
      price: 'Rs. 600',
    },
    fancyGreenTop: {
      title: 'Fancy Green Top',
      price: 'Rs. 700',
    },
    stylishDress: {
      title: 'Stylish Dress',
      price: 'Rs. 1500',
    },
  },
  contactUsInformation: <ContactUsInformation>{
    name: 'John Smith',
    email: 'johnsmith@gmail.com',
    subject: 'Wrong shirt received',
    message: `Dear team,
I have ordered a Blue Top shirt but instead I have received the Winter Top.
Please send me the one I have ordered.
Order number: 1337
You can find the picture of the product I have received inside of the attachment.
Regards,
John`,
    filePath: 'data/winter-top.jpg',
  },
};
