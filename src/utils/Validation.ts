export const isEmail = (val: string) => /\S+@\S+\.\S+/.test(val);

export const isPhone = (val: string) => /^[0-9]{10}$/.test(val);