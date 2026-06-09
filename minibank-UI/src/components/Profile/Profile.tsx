import React, { useState, useId, useRef, useEffect } from 'react';
import classNames from 'classnames/bind';
import styles from './Profile.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell,
  faQuestionCircle,
  faCamera,
  faCog,
  faLock,
  faShield,
  faHistory,
  faChevronRight,
  faHeadset,
  faUser,
  faHome,
  faExchangeAlt,
  faReceipt,
  faCreditCard,
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';
import { getUserData, getAuthToken, saveAuthData, clearAuthData } from '../../services/authStorage';

const cx = classNames.bind(styles);

const faIconMap: Record<string, any> = {
  notifications: faBell,
  help: faQuestionCircle,
  photo_camera: faCamera,
  settings: faCog,
  lock: faLock,
  verified_user: faShield,
  history: faHistory,
  chevron_right: faChevronRight,
  support_agent: faHeadset,
  person: faUser,
  dashboard: faHome,
  sync_alt: faExchangeAlt,
  receipt_long: faReceipt,
  credit_card: faCreditCard,
  verified: faCheckCircle,
};

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface ProfileFormData {
  fullName: string;
  phone: string;
  email: string;
  dob: string;
  idNumber: string;
  address: string;
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

interface FormFieldProps {
  label: string;
  id: string;
  type?: React.HTMLInputTypeAttribute;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readOnly?: boolean;
  hint?: string;
  fullWidth?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  readOnly = false,
  hint,
  fullWidth = false,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className={cx(fullWidth ? 'fieldGroupFull' : 'fieldGroup')}>
      <label
        htmlFor={id}
        className={cx('fieldLabel', { fieldLabelFocused: focused && !readOnly })}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        className={cx(readOnly ? 'textInputReadonly' : 'textInput')}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {hint && (
        <p className={cx('fieldHint')}>
          <FontAwesomeIcon icon={faQuestionCircle} className={cx('fieldHintIcon')} />
          {hint}
        </p>
      )}
    </div>
  );
};

interface TextAreaFieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  id,
  value,
  onChange,
  rows = 3,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className={cx('fieldGroupFull')}>
      <label
        htmlFor={id}
        className={cx('fieldLabel', { fieldLabelFocused: focused })}
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        rows={rows}
        className={cx('textareaInput')}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
};

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [twoFaEnabled, setTwoFaEnabled] = useState(true);
  const toggleId = useId();

  // Load user data dynamically
  const currentUser = getUserData();
  const token = getAuthToken();

  useEffect(() => {
    if (!token || !currentUser) {
      alert("Vui lòng đăng nhập để truy cập trang cá nhân.");
      navigate("/login");
    }
  }, [token, currentUser, navigate]);

  const [form, setForm] = useState<ProfileFormData>({
    fullName: currentUser?.username || 'Nguyễn Văn A',
    phone: '090 123 4567',
    email: currentUser?.email || 'vana.nguyen@email.com',
    dob: '1990-01-01',
    idNumber: '012345678901',
    address: '123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
  });

  const DEFAULT_AVATAR = 'https://lh3.googleusercontent.com/aida/AP1WRLsnxr80E6hzynYhnozKRmtIvQSpW2E9HeARwwnariwE8JjeJILzLoB8eTkrIU6lyJvt7NCwKkr8G_Mmj2fOIw_k5v4c3xsyGOT1IlLttZhnr90R-uo03VDZyDqeRNfXz4UMwgSkFuAN-GYOoOQuaw4RxMV7fD24bIjZ7Eld7Op09wojSExAoDU42huqPITW5L5-yVfsmq3UBneZnlx54y08Q5zvqmBFq34aojXRWEwVbl_SZt2GNXoVYA';
  const [avatarUrl, setAvatarUrl] = useState<string>(currentUser?.avatar_url || DEFAULT_AVATAR);
  const [uploading, setUploading] = useState<boolean>(false);

  const handleChange =
    (field: keyof ProfileFormData) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      };

  const handleCancel = () => {
    setForm({
      fullName: currentUser?.username || 'Nguyễn Văn A',
      phone: '090 123 4567',
      email: currentUser?.email || 'vana.nguyen@email.com',
      dob: '1990-01-01',
      idNumber: '012345678901',
      address: '123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Đã lưu thông tin cá nhân thành công.");
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];

    // Client-side file validation
    // const allowedExtensions = ['png', 'jpg', 'jpeg', 'gif', 'webp'];
    // const fileExt = file.name.split('.').pop()?.toLowerCase() || '';
    // if (!allowedExtensions.includes(fileExt)) {
    //   alert("Chỉ cho phép tải lên các tệp ảnh (PNG, JPG, JPEG, GIF, WEBP)");
    //   return;
    // }

    if (file.size > 5 * 1024 * 1024) {
      alert("Kích thước tệp quá lớn. Giới hạn tải lên là 5MB.");
      return;
    }

    const formData = new FormData();
    formData.append('avatar', file);

    setUploading(true);
    try {
      const serverHost = import.meta.env.VITE_SERVER_HOST || 'http://localhost';
      const serverPort = import.meta.env.VITE_SERVER_PORT || '3000';
      const response = await fetch(`${serverHost}:${serverPort}/profile/upload-avatar`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setAvatarUrl(data.avatarUrl);
        // Update stored auth info
        if (currentUser && token) {
          saveAuthData({
            message: data.message,
            token: token,
            user: data.user
          });
        }
        alert("Cập nhật ảnh đại diện thành công!");
      } else {
        alert(`Tải ảnh thất bại: ${data.message}`);
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Lỗi kết nối đến server");
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    clearAuthData();
    navigate('/login');
  };

  return (
    <div className={cx('pageWrapper')}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      // accept="image/png, image/jpeg, image/jpg, image/gif, image/webp"
      // accept='*'
      />
      {/* ── TopNavBar ── */}
      <header className={cx('topNav')}>
        <div className={cx('topNavInner')}>
          <div className={cx('topNavLeft')}>
            <span className={cx('brandLogo')}>ViệtBank</span>
          </div>

          <nav className={cx('topNavLinks')}>
            <Link to="/dashboard" className={cx('navLink')}>Trang chủ</Link>
            <Link to="/transfer" className={cx('navLink')}>Chuyển tiền</Link>
            <a href="#" className={cx('navLink')}>Tiết kiệm</a>
            <a href="#" className={cx('navLink')}>Thanh toán</a>
          </nav>

          <div className={cx('topNavRight')}>
            <button className={cx('iconButton')} type="button" aria-label="Thông báo">
              <FontAwesomeIcon icon={faIconMap['notifications']} className={cx('navIcon')} />
            </button>
            <button className={cx('iconButton')} type="button" aria-label="Trợ giúp">
              <FontAwesomeIcon icon={faIconMap['help']} className={cx('navIcon')} />
            </button>
            <div className={cx('topNavAvatar')}>
              <img src={avatarUrl} alt="Ảnh đại diện người dùng" className={cx('topNavAvatarImg')} />
            </div>
          </div>
        </div>
      </header>

      <div className={cx('bodyWrapper')}>
        {/* ── SideNavBar ── */}
        <aside className={cx('sideNav')}>
          <div className={cx('sideNavProfile')}>
            <div className={cx('sideNavProfileRow')}>
              <div className={cx('sideNavAvatarRing')}>
                <img src={avatarUrl} alt={currentUser?.username || 'Nguyễn Văn A'} className={cx('sideNavAvatarImg')} />
              </div>
              <div>
                <p className={cx('sideNavName')}>{currentUser?.username || 'Nguyễn Văn A'}</p>
                <p className={cx('sideNavBadge')}>Khách hàng ưu tiên</p>
              </div>
            </div>
          </div>

          <nav>
            <ul className={cx('sideNavMenu')}>
              {[
                { icon: 'dashboard', label: 'Tổng quan', to: '/dashboard' },
                { icon: 'sync_alt', label: 'Chuyển khoản', to: '/transfer' },
                { icon: 'receipt_long', label: 'Lịch sử', to: '#' },
                { icon: 'credit_card', label: 'Thẻ của tôi', to: '#' },
              ].map(({ icon, label, to }) => (
                <li key={label}>
                  {to && to.startsWith('/') ? (
                    <Link to={to} className={cx('sideNavItem')}>
                      <FontAwesomeIcon icon={faIconMap[icon] ?? faQuestionCircle} />
                      <span>{label}</span>
                    </Link>
                  ) : (
                    <a href={to} className={cx('sideNavItem')}>
                      <FontAwesomeIcon icon={faIconMap[icon] ?? faQuestionCircle} />
                      <span>{label}</span>
                    </a>
                  )}
                </li>
              ))}
              <li>
                <Link to="/profile" className={cx('sideNavItem', 'sideNavItemActive')}>
                  <FontAwesomeIcon icon={faCog} />
                  <span>Cài đặt</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className={cx('sideNavBottom')}>
            <a href="#" className={cx('sideNavSupportLink')}>
              <FontAwesomeIcon icon={faHeadset} />
              <span>Hỗ trợ 24/7</span>
            </a>
            <button className={cx('logoutButton')} type="button" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className={cx('mainContent')}>
          {/* Breadcrumb + Title */}
          <div className={cx('pageHeading')}>
            <nav className={cx('breadcrumb')} aria-label="Breadcrumb">
              <Link to="/dashboard" className={cx('breadcrumbLink')}>Trang chủ</Link>
              <FontAwesomeIcon icon={faChevronRight} className={cx('breadcrumbSeparator')} aria-hidden />
              <Link to="/profile" className={cx('breadcrumbLink')}>Cài đặt</Link>
              <FontAwesomeIcon icon={faChevronRight} className={cx('breadcrumbSeparator')} aria-hidden />
              <span className={cx('breadcrumbCurrent')}>Hồ sơ cá nhân</span>
            </nav>
            <h1 className={cx('pageTitle')}>Hồ sơ cá nhân</h1>
          </div>

          <div className={cx('contentGrid')}>
            {/* ── Left Column ── */}
            <div className={cx('leftColumn')}>
              {/* Profile Overview */}
              <div className={cx('profileOverviewCard')}>
                <div className={cx('avatarGroup')}>
                  <div className={cx('avatarRing')}>
                    <img src={avatarUrl} alt={currentUser?.username || 'Nguyễn Văn A'} className={cx('avatarImage')} />
                  </div>
                  <button
                    type="button"
                    className={cx('cameraButton')}
                    aria-label="Thay đổi ảnh đại diện"
                    onClick={handleCameraClick}
                    disabled={uploading}
                  >
                    <FontAwesomeIcon icon={faIconMap['photo_camera']} className={cx('cameraIcon')} />
                  </button>
                </div>

                <h2 className={cx('profileName')}>{currentUser?.username || 'Nguyễn Văn A'}</h2>
                <span className={cx('profileBadge')}>Khách hàng ưu tiên</span>

                <div className={cx('profileMeta')}>
                  <span>Thành viên từ:</span>
                  <span className={cx('profileMetaValue')}>15/03/2020</span>
                </div>
              </div>

              {/* Security Card */}
              <div className={cx('securityCard')}>
                <h3 className={cx('securityTitle')}>
                  <FontAwesomeIcon icon={faShield} className={cx('securityTitleIcon')} />
                  Bảo mật
                </h3>

                <div className={cx('securityList')}>
                  {/* Change password */}
                  <a href="#" className={cx('securityLinkItem')}>
                    <div className={cx('securityItemLeft')}>
                      <FontAwesomeIcon icon={faLock} className={cx('securityItemIcon')} />
                      <span className={cx('securityItemLabel')}>Đổi mật khẩu</span>
                    </div>
                    <FontAwesomeIcon icon={faChevronRight} className={cx('securityChevron')} />
                  </a>

                  {/* 2FA Toggle */}
                  <div className={cx('twoFaRow')}>
                    <div className={cx('securityItemLeft')}>
                      <FontAwesomeIcon icon={faShield} className={cx('securityItemIcon')} />
                      <div className={cx('twoFaLabelGroup')}>
                        <span className={cx('twoFaLabel')}>Xác thực 2 yếu tố (2FA)</span>
                        <span className={cx('twoFaHint')}>Tăng cường bảo mật cho tài khoản</span>
                      </div>
                    </div>
                    <label className={cx('toggleWrapper')} htmlFor={toggleId}>
                      <input
                        id={toggleId}
                        type="checkbox"
                        className={cx('toggleInput')}
                        checked={twoFaEnabled}
                        onChange={(e) => setTwoFaEnabled(e.target.checked)}
                      />
                      <div className={cx('toggleTrack', { toggleTrackOn: twoFaEnabled })} />
                    </label>
                  </div>

                  {/* Login history */}
                  <a href="#" className={cx('securityLinkItem')}>
                    <div className={cx('securityItemLeft')}>
                      <FontAwesomeIcon icon={faHistory} className={cx('securityItemIcon')} />
                      <span className={cx('securityItemLabel')}>Lịch sử đăng nhập</span>
                    </div>
                    <FontAwesomeIcon icon={faChevronRight} className={cx('securityChevron')} />
                  </a>
                </div>
              </div>
            </div>

            {/* ── Right Column ── */}
            <div className={cx('rightColumn')}>
              {/* Personal Info Form */}
              <div className={cx('infoCard')}>
                <div className={cx('infoCardHeader')}>
                  <h3 className={cx('infoCardTitle')}>Thông tin cá nhân</h3>
                  <span className={cx('verifiedBadge')}>
                    <FontAwesomeIcon icon={faCheckCircle} className={cx('verifiedIcon')} />
                    Đã xác thực
                  </span>
                </div>

                <form className={cx('infoForm')} onSubmit={handleSubmit}>
                  <FormField
                    id="fullName"
                    label="Họ và tên"
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                  />
                  <FormField
                    id="phone"
                    label="Số điện thoại"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                  />
                  <FormField
                    id="email"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                  />
                  <FormField
                    id="dob"
                    label="Ngày sinh"
                    type="date"
                    value={form.dob}
                    onChange={handleChange('dob')}
                  />
                  <FormField
                    id="idNumber"
                    label="Số CMND/CCCD"
                    value={form.idNumber}
                    readOnly
                    hint="Liên hệ chi nhánh để thay đổi số định danh."
                  />
                  <TextAreaField
                    id="address"
                    label="Địa chỉ liên lạc"
                    value={form.address}
                    onChange={handleChange('address')}
                    rows={3}
                  />

                  <div className={cx('formActions')}>
                    <button
                      type="button"
                      className={cx('cancelButton')}
                      onClick={handleCancel}
                    >
                      Hủy
                    </button>
                    <button type="submit" className={cx('saveButton')}>
                      Lưu thay đổi
                    </button>
                  </div>
                </form>
              </div>

              {/* Status Banner */}
              <div className={cx('statusBanner')}>
                <FontAwesomeIcon
                  icon={faIconMap['verified']}
                  style={{ color: '#285ab9', fontSize: 32, flexShrink: 0 }}
                />
                <div>
                  <h4 className={cx('statusBannerTitle')}>Tài khoản đã xác thực cấp cao</h4>
                  <p className={cx('statusBannerText')}>
                    Bạn đang tận hưởng tất cả các đặc quyền dành cho Khách hàng ưu tiên bao gồm
                    hạn mức giao dịch cao và lãi suất ưu đãi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ── Footer ── */}
      <footer className={cx('footer')}>
        <div className={cx('footerInner')}>
          <div className={cx('footerBrand')}>
            <span className={cx('footerBrandName')}>ViệtBank</span>
            <p className={cx('footerCopy')}>© 2024 ViệtBank. Bảo mật &amp; An toàn.</p>
          </div>
          <div className={cx('footerLinks')}>
            <a href="#" className={cx('footerLink')}>Điều khoản</a>
            <a href="#" className={cx('footerLink')}>Liên hệ</a>
            <a href="#" className={cx('footerLink')}>Chi nhánh</a>
          </div>
        </div>
      </footer>

      {/* ── Mobile BottomNavBar ── */}
      <nav className={cx('mobileBottomNav')} aria-label="Mobile navigation">
        <Link to="/dashboard" className={cx('mobileNavButton')}>
          <FontAwesomeIcon icon={faHome} />
          <span>Trang chủ</span>
        </Link>
        <Link to="/transfer" className={cx('mobileNavButton')}>
          <FontAwesomeIcon icon={faExchangeAlt} />
          <span>Giao dịch</span>
        </Link>
        <Link to="/profile" className={cx('mobileNavButtonActive')}>
          <FontAwesomeIcon icon={faUser} />
          <span>Hồ sơ</span>
        </Link>
        <button type="button" className={cx('mobileNavButton')}>
          <FontAwesomeIcon icon={faBell} />
          <span>Thông báo</span>
        </button>
      </nav>
    </div>
  );
};

export default Profile;