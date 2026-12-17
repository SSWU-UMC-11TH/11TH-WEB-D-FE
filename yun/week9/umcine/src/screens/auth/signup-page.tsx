"use client";

import Link from "next/link";
import "./auth-pages.css";
import { useSignupMutation } from "@/hooks/use-signup-mutation";
import { checkEmailDuplicate } from "@/api/members/check-email-duplicate";
import { checkNicknameDuplicate } from "@/api/members/check-nickname-duplicate";

const DEFAULT_DUPLICATE_CHECK = {
  isChecking: false,
  isAvailable: false,
};

type DuplicateCheckKey = "email" | "nickname";

import { useState, type FormEvent } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;

const DEFAULT_FORM = {
  email: "",
  nickname: "",
  password: "",
  passwordConfirm: "",
};

type FormKey = keyof typeof DEFAULT_FORM;

export function SignupPage() {
  const signupMutation = useSignupMutation();
  const [duplicateCheck, setDuplicateCheck] = useState({
    email: { ...DEFAULT_DUPLICATE_CHECK },
    nickname: { ...DEFAULT_DUPLICATE_CHECK },
  });
  const [form, setForm] = useState(DEFAULT_FORM);

  // 입력값 유효성 검사
  const isEmailValid = EMAIL_REGEX.test(form.email.trim());

  const isNicknameValid =
    form.nickname.trim().length >= 2 && form.nickname.trim().length <= 12;

  const isPasswordValid = PASSWORD_REGEX.test(form.password);

  const isPasswordConfirmValid =
    form.passwordConfirm.length > 0 && form.password === form.passwordConfirm;

  const isFormValid =
    isEmailValid &&
    isNicknameValid &&
    isPasswordValid &&
    isPasswordConfirmValid;

  const canSubmit =
    isFormValid &&
    duplicateCheck.email.isAvailable &&
    duplicateCheck.nickname.isAvailable;
  const handleChangeField = (key: FormKey, value: string) => {
    if (key === "email" || key === "nickname") {
      if (duplicateCheck[key].isChecking) return;

      setDuplicateCheck((prev) => ({
        ...prev,
        [key]: { ...DEFAULT_DUPLICATE_CHECK },
      }));
    }

    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleCheckDuplicate = async (key: DuplicateCheckKey) => {
    const isValid = key === "email" ? isEmailValid : isNicknameValid;

    if (!isValid || duplicateCheck[key].isChecking) return;

    const label = key === "email" ? "이메일" : "닉네임";

    setDuplicateCheck((prev) => ({
      ...prev,
      [key]: { isChecking: true, isAvailable: false },
    }));

    try {
      const response =
        key === "email"
          ? await checkEmailDuplicate(form.email.trim())
          : await checkNicknameDuplicate(form.nickname.trim());

      const isAvailable = response.available;

      setDuplicateCheck((prev) => ({
        ...prev,
        [key]: { ...prev[key], isAvailable },
      }));

      alert(
        isAvailable
          ? `사용할 수 있는 ${label}이에요.`
          : `이미 사용 중인 ${label}이에요.`,
      );
    } catch {
      setDuplicateCheck((prev) => ({
        ...prev,
        [key]: { ...prev[key], isAvailable: false },
      }));

      alert("중복 확인에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setDuplicateCheck((prev) => ({
        ...prev,
        [key]: { ...prev[key], isChecking: false },
      }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!canSubmit || signupMutation.isPending) return;

    signupMutation.mutate({
      email: form.email.trim(),
      nickname: form.nickname.trim(),
      password: form.password,
    });
  };

  return (
    <div className="auth-page">
      <main className="login-main">
        <form className="signup-form" onSubmit={handleSubmit} noValidate>
          <h1>회원가입</h1>

          {/* 이메일 */}
          <div className="signup-field">
            <label htmlFor="signup-email">이메일</label>

            <div className="signup-input">
              <input
                id="signup-email"
                type="email"
                placeholder="name@example.com"
                disabled={duplicateCheck.email.isChecking}
                value={form.email}
                onChange={(e) => handleChangeField("email", e.target.value)}
              />

              <button
                type="button"
                disabled={!isEmailValid || duplicateCheck.email.isChecking}
                onClick={() => handleCheckDuplicate("email")}
              >
                {duplicateCheck.email.isChecking ? "확인 중" : "중복 확인"}
              </button>
            </div>

            {form.email && !isEmailValid && (
              <p className="signup-error">
                올바른 이메일 형식을 입력해 주세요.
              </p>
            )}
          </div>

          {/* 닉네임 */}
          <div className="signup-field">
            <label htmlFor="signup-nickname">닉네임</label>

            <div className="signup-input">
              <input
                id="signup-nickname"
                type="text"
                placeholder="2~12자"
                disabled={duplicateCheck.nickname.isChecking}
                value={form.nickname}
                onChange={(e) => handleChangeField("nickname", e.target.value)}
              />

              <button
                type="button"
                disabled={
                  !isNicknameValid || duplicateCheck.nickname.isChecking
                }
                onClick={() => handleCheckDuplicate("nickname")}
              >
                {duplicateCheck.nickname.isChecking ? "확인 중" : "중복 확인"}
              </button>
            </div>

            {form.nickname && !isNicknameValid && (
              <p className="signup-error">닉네임은 2~12자로 입력해 주세요.</p>
            )}
          </div>

          {/* 비밀번호 */}
          <div className="signup-field">
            <label htmlFor="signup-password">비밀번호</label>

            <div className="signup-input">
              <input
                id="signup-password"
                type="password"
                placeholder="8자 이상"
                value={form.password}
                onChange={(e) => handleChangeField("password", e.target.value)}
              />
            </div>

            <p
              className={
                form.password && !isPasswordValid
                  ? "signup-error"
                  : "signup-help"
              }
            >
              영문 대·소문자, 숫자, 특수문자를 모두 포함해 8자 이상 입력해
              주세요.
            </p>
          </div>

          {/* 비밀번호 확인 */}
          <div className="signup-field">
            <label htmlFor="signup-password-confirm">비밀번호 확인</label>

            <div className="signup-input">
              <input
                id="signup-password-confirm"
                type="password"
                placeholder="다시 입력"
                value={form.passwordConfirm}
                onChange={(e) =>
                  handleChangeField("passwordConfirm", e.target.value)
                }
              />
            </div>

            {form.passwordConfirm && !isPasswordConfirmValid && (
              <p className="signup-error">비밀번호가 일치하지 않습니다.</p>
            )}
          </div>

          {/* 가입 버튼 */}
          <button
            type="submit"
            className="auth-primary signup-submit"
            disabled={!canSubmit || signupMutation.isPending}
          >
            {signupMutation.isPending ? "가입 중" : "가입하기"}
          </button>

          <p className="signup-link">
            이미 계정이 있나요? <Link href="/login">로그인</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
