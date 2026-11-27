// ============================================================
// 역할: 고객문의 페이지 (/contact)
//  - 입력 항목: 회사명, 담당자 이름, 이메일, 연락처, 문의 유형, 문의 제목, 문의 내용
//  - 입력값 검사(유효성 검사) 후 접수 완료 화면을 보여 줍니다.
//  - 백엔드가 없으므로 문의 내용은 이 브라우저의 localStorage 에 저장합니다. (실습/데모용)
//  - 서비스 페이지에서 넘어오면 ?type=홈페이지 제작 처럼 문의 유형이 미리 선택됩니다.
// ============================================================
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import { COMPANY } from '../data/company';
import { INQUIRY_TYPES } from '../data/content';

const STORAGE_KEY = 'smart_solution_inquiries';

// 입력 칸의 처음 상태
const EMPTY_FORM = {
  company: '',
  name: '',
  email: '',
  phone: '',
  type: '',
  title: '',
  content: '',
  agree: false, // 개인정보 수집 동의
};

/** 연락처를 입력하는 동안 자동으로 하이픈(-)을 넣어 줌: 01012345678 → 010-1234-5678 */
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11); // 숫자만 남기고 최대 11자리
  if (digits.startsWith('02')) {
    // 서울 지역번호(02): 02-123-4567 / 02-1234-5678
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length <= 9) return `${digits.slice(0, 2)}-${digits.slice(2, digits.length - 4)}-${digits.slice(-4)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length <= 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

/** 입력값 검사: 문제가 있는 항목만 { 항목이름: '안내 문구' } 로 돌려줌 (없으면 빈 객체) */
function validate(values) {
  const errors = {};

  if (!values.company.trim()) errors.company = '회사명을 입력해 주세요.';
  if (!values.name.trim()) errors.name = '담당자 이름을 입력해 주세요.';

  if (!values.email.trim()) errors.email = '이메일을 입력해 주세요.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = '이메일 형식이 올바르지 않습니다.';

  if (!values.phone.trim()) errors.phone = '연락처를 입력해 주세요.';
  else if (!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(values.phone)) errors.phone = '연락처 형식이 올바르지 않습니다. (예: 010-1234-5678)';

  if (!values.type) errors.type = '문의 유형을 선택해 주세요.';
  if (!values.title.trim()) errors.title = '문의 제목을 입력해 주세요.';

  if (!values.content.trim()) errors.content = '문의 내용을 입력해 주세요.';
  else if (values.content.trim().length < 10) errors.content = '문의 내용은 10자 이상 입력해 주세요.';

  if (!values.agree) errors.agree = '개인정보 수집 및 이용에 동의해 주세요.';

  return errors;
}

/** 접수한 문의를 localStorage 에 저장 (저장소를 쓸 수 없는 환경이어도 화면이 멈추지 않게 try/catch) */
function saveInquiry(inquiry) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const list = Array.isArray(saved) ? saved : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, inquiry]));
  } catch {
    // 저장 실패는 무시 (데모용 저장이므로)
  }
}

function Contact() {
  usePageTitle('고객문의');

  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');

  // 서비스 페이지에서 넘어온 문의 유형이 올바른 값이면 미리 선택
  const [values, setValues] = useState({
    ...EMPTY_FORM,
    type: INQUIRY_TYPES.includes(typeParam) ? typeParam : '',
  });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null); // 접수 완료 정보 (null 이면 입력 화면)

  // 입력값이 바뀔 때: 값을 저장하고, 그 칸의 오류 문구는 지움
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : name === 'phone' ? formatPhone(value) : value;

    setValues({ ...values, [name]: nextValue });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  }

  // [문의 접수] 버튼 / Enter
  function handleSubmit(e) {
    e.preventDefault(); // 폼 기본 동작(새로고침) 막기

    const result = validate(values);
    setErrors(result);
    if (Object.keys(result).length > 0) {
      // 첫 번째 오류 칸으로 이동해서 바로 고칠 수 있게 함
      const firstName = Object.keys(result)[0];
      document.getElementById(`field-${firstName}`)?.focus();
      return;
    }

    const inquiry = {
      id: `Q${Date.now().toString().slice(-8)}`, // 접수번호
      ...values,
      createdAt: new Date().toLocaleString('ko-KR'),
    };
    saveInquiry(inquiry);
    setReceipt(inquiry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 오류가 있으면 빨간 테두리(is-invalid), 아니면 기본
  function inputClass(name) {
    return errors[name] ? 'form-control is-invalid' : 'form-control';
  }

  // ---------- 접수 완료 화면 ----------
  if (receipt) {
    return (
      <div>
        <PageHero current="고객문의" title="고객문의" subtitle="문의가 정상적으로 접수되었습니다." />
        <section className="section">
          <div className="container" style={{ maxWidth: 720 }}>
            <div className="done-card text-center">
              <i className="bi bi-check-circle-fill" />
              <h3 className="fw-bold mt-3">문의가 접수되었습니다</h3>
              <p className="text-secondary">
                담당자가 확인 후 입력하신 이메일 또는 연락처로 영업일 기준 1~2일 내에 회신드리겠습니다.
              </p>

              <dl className="row text-start receipt mb-4">
                <dt className="col-4">접수번호</dt>
                <dd className="col-8">{receipt.id}</dd>
                <dt className="col-4">회사명 / 담당자</dt>
                <dd className="col-8">
                  {receipt.company} / {receipt.name}
                </dd>
                <dt className="col-4">문의 유형</dt>
                <dd className="col-8">{receipt.type}</dd>
                <dt className="col-4">문의 제목</dt>
                <dd className="col-8">{receipt.title}</dd>
                <dt className="col-4">접수 일시</dt>
                <dd className="col-8">{receipt.createdAt}</dd>
              </dl>

              <div className="d-flex flex-wrap justify-content-center gap-2">
                <button
                  className="btn btn-brand"
                  onClick={() => {
                    setValues(EMPTY_FORM);
                    setErrors({});
                    setReceipt(null);
                  }}
                >
                  새 문의 작성
                </button>
                <Link to="/" className="btn btn-outline-secondary">
                  홈으로
                </Link>
              </div>
              <p className="small text-muted mt-4 mb-0">※ 데모 사이트이므로 문의 내용은 이 브라우저(localStorage)에만 저장됩니다.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ---------- 문의 입력 화면 ----------
  return (
    <div>
      <PageHero
        current="고객문의"
        title="고객문의"
        subtitle="프로젝트에 대해 궁금한 점을 남겨 주세요. 빠르게 답변드리겠습니다."
      />

      <section className="section">
        <div className="container">
          <div className="row g-5">
            {/* 문의 폼 */}
            <div className="col-lg-8">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h4 className="fw-bold mb-4">프로젝트 문의</h4>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="field-company" className="form-label">
                      회사명 <span className="req">*</span>
                    </label>
                    <input
                      id="field-company"
                      name="company"
                      className={inputClass('company')}
                      value={values.company}
                      onChange={handleChange}
                      placeholder="예: (주)한울제조"
                      maxLength={50}
                    />
                    {errors.company && <div className="invalid-feedback">{errors.company}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="field-name" className="form-label">
                      담당자 이름 <span className="req">*</span>
                    </label>
                    <input
                      id="field-name"
                      name="name"
                      className={inputClass('name')}
                      value={values.name}
                      onChange={handleChange}
                      placeholder="예: 홍길동"
                      maxLength={30}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="field-email" className="form-label">
                      이메일 <span className="req">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      className={inputClass('email')}
                      value={values.email}
                      onChange={handleChange}
                      placeholder="example@company.com"
                      maxLength={100}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="field-phone" className="form-label">
                      연락처 <span className="req">*</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      className={inputClass('phone')}
                      value={values.phone}
                      onChange={handleChange}
                      placeholder="010-1234-5678"
                    />
                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="field-type" className="form-label">
                      문의 유형 <span className="req">*</span>
                    </label>
                    <select
                      id="field-type"
                      name="type"
                      className={errors.type ? 'form-select is-invalid' : 'form-select'}
                      value={values.type}
                      onChange={handleChange}
                    >
                      <option value="">문의 유형을 선택하세요</option>
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.type && <div className="invalid-feedback">{errors.type}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="field-title" className="form-label">
                      문의 제목 <span className="req">*</span>
                    </label>
                    <input
                      id="field-title"
                      name="title"
                      className={inputClass('title')}
                      value={values.title}
                      onChange={handleChange}
                      placeholder="문의 제목을 입력하세요"
                      maxLength={100}
                    />
                    {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                  </div>

                  <div className="col-12">
                    <label htmlFor="field-content" className="form-label">
                      문의 내용 <span className="req">*</span>
                    </label>
                    <textarea
                      id="field-content"
                      name="content"
                      rows={7}
                      className={inputClass('content')}
                      value={values.content}
                      onChange={handleChange}
                      placeholder="프로젝트 목적, 원하는 기능, 일정, 예산 등을 자유롭게 적어 주세요. (10자 이상)"
                      maxLength={2000}
                    />
                    {errors.content && <div className="invalid-feedback">{errors.content}</div>}
                    <div className="text-end small text-muted mt-1">{values.content.length} / 2000</div>
                  </div>

                  <div className="col-12">
                    <div className="form-check">
                      <input
                        id="field-agree"
                        name="agree"
                        type="checkbox"
                        className={errors.agree ? 'form-check-input is-invalid' : 'form-check-input'}
                        checked={values.agree}
                        onChange={handleChange}
                      />
                      <label htmlFor="field-agree" className="form-check-label">
                        개인정보 수집 및 이용에 동의합니다. <span className="req">*</span>
                        <div className="small text-muted">
                          수집 항목: 회사명, 이름, 이메일, 연락처 / 이용 목적: 문의 답변 / 보유 기간: 답변 완료 후 1년
                        </div>
                      </label>
                      {errors.agree && <div className="invalid-feedback">{errors.agree}</div>}
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-brand btn-lg px-5 mt-4">
                  문의 접수하기
                </button>
              </form>
            </div>

            {/* 회사 연락처 안내 */}
            <div className="col-lg-4">
              <aside className="contact-info">
                <h5 className="fw-bold mb-4">연락처 안내</h5>
                <ul className="list-unstyled">
                  <li>
                    <i className="bi bi-geo-alt" />
                    <div>
                      <strong>주소</strong>
                      <span>{COMPANY.address}</span>
                    </div>
                  </li>
                  <li>
                    <i className="bi bi-telephone" />
                    <div>
                      <strong>전화</strong>
                      <span>{COMPANY.phone}</span>
                    </div>
                  </li>
                  <li>
                    <i className="bi bi-envelope" />
                    <div>
                      <strong>이메일</strong>
                      <span>{COMPANY.email}</span>
                    </div>
                  </li>
                  <li>
                    <i className="bi bi-clock" />
                    <div>
                      <strong>운영 시간</strong>
                      <span>{COMPANY.hours}</span>
                    </div>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
