const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AuthFormValues = {
  email: string;
  password: string;
};

export function validateAuthForm(formData: FormData): {
  data: AuthFormValues | null;
  error: string | null;
} {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");

  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const password = typeof rawPassword === "string" ? rawPassword.trim() : "";

  if (!email || !password) {
    return {
      data: null,
      error: "请输入邮箱和密码。",
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      data: null,
      error: "邮箱格式不正确。",
    };
  }

  if (password.length < 6) {
    return {
      data: null,
      error: "密码至少需要 6 位。",
    };
  }

  return {
    data: {
      email,
      password,
    },
    error: null,
  };
}
