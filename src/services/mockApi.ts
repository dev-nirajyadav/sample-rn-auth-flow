let storedOtp: string | null = null;

export const mockSendOtp = (input: string): Promise<void> => {
  return new Promise((resolve) => {
    storedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`Mock: Sent OTP ${storedOtp} to ${input}`);
    setTimeout(() => resolve(), 800);
  });
};

export const mockVerifyOtp = (
  input: string,
  enteredOtp: string
): Promise<any> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!storedOtp) return reject(new Error('OTP expired. Please resend.'));
      if (enteredOtp === storedOtp) {
        resolve({
          name: 'OTP User',
          email: input,
          isGmailLogin: false,
        });
        storedOtp = null;
      } else reject(new Error('Invalid OTP. Try again.'));
    }, 1000);
  });
};

export const mockGoogleSignIn = (): Promise<any> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: 'Mock User',
        email: 'mock_user@gmail.com',
        isGmailLogin: true,
      });
    }, 1000);
  });
};
