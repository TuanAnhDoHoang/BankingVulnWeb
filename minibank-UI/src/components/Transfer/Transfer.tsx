import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames/bind';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getUserData, type UserData } from '../../services/authStorage';
import {
  faBell,
  faQuestionCircle,
  faUser,
  faGauge,
  faExchangeAlt,
  faReceipt,
  faCreditCard,
  faCog,
  faHeadset,
  faWallet,
  faChevronDown,
  faAddressBook,
  faChevronRight,
  faShield,
  faHouse,
  faUniversity,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import styles from './Transfer.module.scss';
import { Link } from 'react-router-dom';

const cx = classNames.bind(styles);

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface RecentContact {
  id: number;
  name: string;
  bank: string;
  avatarUrl: string;
}

// ─────────────────────────────────────────────
// Mock data
// ─────────────────────────────────────────────

const RECENT_CONTACTS: RecentContact[] = [
  {
    id: 1,
    name: 'TRAN VAN HOANG',
    bank: 'Techcombank - ...4567',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ0Vmouq98Q-kSRGUbsYDkS5e7LZrJjZBUNUe77T-PPfR7eoh8MoAaGKXHzdApvLt1oKjeHo_-KSn0w9m58uxZ-YjnjHfMuHz5moAPbNQTImlRy6FH3u3ISkgXgen91bAF3LMXZWs3rWYh2_lJZFM2y9pHabwrJXyouZ7lN60YRA9XeLf_0pDFM_gNu8RPIunKHFSJVU1-qWlT9uEhyM8lKP73Ht9U09r8KuF_27ZAuYDjgjPs-yPkQNhDDVDs_cAcJ_0AGBMkc2I',
  },
  {
    id: 2,
    name: 'LE THI ANH',
    bank: 'ViệtBank - ...8821',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6oxWdUR3UvefEfn5euJIAH24U7kL56ugV0F4wzb1OwnY1xLSFy5lMZZ0CD05quCZLW9KozvcwwGW1vXhDvGbLwz0csbb_dIAxAs1NVTObL8BpXhY2p59ZAlFtdymygYqUR5I92Px_dZmYwN0m1h9wn2mWWw2gE7AL88QMWKoENTG3hL9_RsP5pvUhsnjK2ACyA-TnNadBsEXXXRGK4n4hv4AzeM0MD4QbMtG3SWaomkjw2hxO5VahNA5Qe5VX9P6S2tzQY9V01aU',
  },
];

const QUICK_AMOUNTS = [
  { label: '100k', value: 100_000 },
  { label: '500k', value: 500_000 },
  { label: '1 triệu', value: 1_000_000 },
  { label: '5 triệu', value: 5_000_000 },
];

const iconMap: Record<string, IconDefinition> = {
  notifications: faBell,
  help: faQuestionCircle,
  person: faUser,
  dashboard: faGauge,
  sync_alt: faExchangeAlt,
  receipt_long: faReceipt,
  credit_card: faCreditCard,
  settings: faCog,
  support_agent: faHeadset,
  account_balance_wallet: faWallet,
  expand_more: faChevronDown,
  contacts: faAddressBook,
  chevron_right: faChevronRight,
  verified_user: faShield,
  home: faHouse,
  account_balance: faUniversity,
};

const Icon: React.FC<{ name: string; className?: string; style?: React.CSSProperties }> = ({ name, className, style }) => (
  <FontAwesomeIcon icon={iconMap[name] ?? faQuestionCircle} className={className} style={style as  any} />
);

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function formatCurrencyString(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('vi-VN').format(Number(digits));
}

// ─────────────────────────────────────────────
// Transfer Component
// ─────────────────────────────────────────────

const Transfer: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [recipientAcc, setRecipientAcc] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientResolved, setRecipientResolved] = useState(false);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [formVisible, setFormVisible] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  // Load user data
  useEffect(() => {
    const user = getUserData();
    setUserData(user);
  }, []);

  // Entry animation
  useEffect(() => {
    const timer = setTimeout(() => setFormVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-discover recipient name
  const handleAccountInput = (value: string) => {
    setRecipientAcc(value);
    if (value.length >= 8) {
      setRecipientName('NGUYEN THE VINH');
      setRecipientResolved(true);
    } else {
      setRecipientName('');
      setRecipientResolved(false);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(formatCurrencyString(e.target.value));
  };

  const handleSetAmount = (val: number) => {
    setAmount(new Intl.NumberFormat('vi-VN').format(val));
  };

  const handleContactSelect = (contact: RecentContact) => {
    setRecipientAcc('0123456789');
    setRecipientName(contact.name);
    setRecipientResolved(true);
  };

  return (
    <div className={cx('pageWrapper')}>
      {/* ── TopNavBar ── */}
      <header className={cx('topNav')}>
        <div className={cx('topNavInner')}>
          <div className={cx('topNavLeft')}>
            <span className={cx('brandLogo')}>ViệtBank</span>
            <nav className={cx('topNavLinks')}>
              <Link to="/dashboard" className={cx('navLink')}>Trang chủ</Link>
              <a href="#" className={cx('navLink', 'navLinkActive')}>Chuyển tiền</a>
              <a href="#" className={cx('navLink')}>Tiết kiệm</a>
              <a href="#" className={cx('navLink')}>Thanh toán</a>
            </nav>
          </div>
          <div className={cx('topNavRight')}>
            <button className={cx('iconButton')} type="button" aria-label="Thông báo">
              <Icon name="notifications" className={cx('navIcon')} />
            </button>
            <button className={cx('iconButton')} type="button" aria-label="Trợ giúp">
              <Icon name="help" className={cx('navIcon')} />
            </button>
            <div className={cx('avatarWrapper')}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2Ee75lLQvfX1erNQUpo34rFec6FwoAQY3LKhiLAApsRRA9d83Qt8odQzjma4zr9NGeQFaL4ba1vtjiEc3wKcW0XLjTIr2JedzaKsWFpqbEEpoxBZK7FQ7JUcIM5RgXqX3AE8bghq21SkMF7xMKjbAQKo60peA4wGRjT39JiH17DkL-kL9Gi0ywzYPiNbn_bb2x7URPfCEzEfth97VJ-AhmgjUHYDWa6Zdh6mrfI_XDsr7eg2SV1cpHd6hH_tIPbFZpH6YWNdlBOk"
                alt="Ảnh đại diện người dùng"
                className={cx('avatarImg')}
              />
            </div>
          </div>
        </div>
      </header>

      <div className={cx('bodyWrapper')}>
        {/* ── SideNavBar ── */}
        <aside className={cx('sideNav')}>
          <div className={cx('sideNavProfile')}>
            <div className={cx('sideNavProfileCard')}>
              <div className={cx('sideNavAvatarCircle')}>
                <Icon name="person" className={cx('sideNavAvatarIcon')} />
              </div>
              <div>
                <p className={cx('sideNavProfileName')}>{userData?.username || 'Người dùng'}</p>
                <p className={cx('sideNavProfileBadge')}>Khách hàng ưu tiên</p>
              </div>
            </div>
          </div>

          <nav>
            <ul className={cx('sideNavMenu')}>
              <li>
                <Link to="/dashboard" className={cx('sideNavItem')}>
                  <Icon name="dashboard" className={cx('navIcon')} />
                  <span>Tổng quan</span>
                </Link>
              </li>
              <li>
                <Link to="/transfer" className={cx('sideNavItem', 'sideNavItemActive')}>
                  <Icon name="sync_alt" className={cx('navIcon')} />
                  <span>Chuyển khoản</span>
                </Link>
              </li>
              <li>
                <a href="#" className={cx('sideNavItem')}>
                  <Icon name="receipt_long" className={cx('navIcon')} />
                  <span>Lịch sử</span>
                </a>
              </li>
              <li>
                <a href="#" className={cx('sideNavItem')}>
                  <Icon name="credit_card" className={cx('navIcon')} />
                  <span>Thẻ của tôi</span>
                </a>
              </li>
              <li>
                <Link to="/profile" className={cx('sideNavItem')}>
                  <Icon name="settings" className={cx('navIcon')} />
                  <span>Cài đặt</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className={cx('sideNavBottom')}>
            <a href="#" className={cx('sideNavSupportLink')}>
              <Icon name="support_agent" className={cx('navIcon')} />
              <span>Hỗ trợ 24/7</span>
            </a>
            <button className={cx('logoutButton')} type="button">
              Đăng xuất
            </button>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className={cx('mainContent')}>
          <div className={cx('contentInner')}>
            {/* Page heading */}
            <div className={cx('pageHeadingBlock')}>
              <h1 className={cx('pageTitle')}>Chuyển tiền nhanh 24/7</h1>
              <p className={cx('pageSubtitle')}>
                Thực hiện giao dịch chuyển tiền an toàn và tức thì đến mọi ngân hàng.
              </p>
            </div>

            <div className={cx('contentGrid')}>
              {/* ── Transfer Form ── */}
              <div className={cx('formColumn')}>
                <div className={cx('formCard')}>
                  <form
                    ref={formRef}
                    className={cx('transferForm')}
                    style={{
                      opacity: formVisible ? 1 : 0,
                      transform: formVisible ? 'translateY(0)' : 'translateY(10px)',
                      transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                    }}
                    onSubmit={(e) => e.preventDefault()}
                  >
                    {/* Source Account */}
                    <div className={cx('fieldGroup')}>
                      <label className={cx('fieldLabel')}>Chọn tài khoản nguồn</label>
                      <div className={cx('accountSelector')}>
                        <div className={cx('accountSelectorCard')} role="button" tabIndex={0}>
                          <div className={cx('accountSelectorLeft')}>
                            <div className={cx('accountIconBox')}>
                              <Icon name="account_balance_wallet" className={cx('navIcon')} />
                            </div>
                            <div>
                              <p className={cx('accountNumber')}>{userData?.account_number || '0000000000'}</p>
                              <p className={cx('accountBalance')}>Số dư: {userData ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(userData.balance) : '0 VND'}</p>
                            </div>
                          </div>
                          <Icon name="expand_more" className={cx('navIcon')} style={{ color: '#737685' }} />
                        </div>
                      </div>
                    </div>

                    {/* Recipient Details */}
                    <div className={cx('recipientGrid')}>
                      {/* Account number */}
                      <div className={cx('fieldGroup')}>
                        <label className={cx('fieldLabel')} htmlFor="recipient_acc">
                          Số tài khoản người nhận
                        </label>
                        <div className={cx('inputWrapper')}>
                          <input
                            id="recipient_acc"
                            type="text"
                            className={cx('textInput')}
                            placeholder="Nhập số tài khoản"
                            value={recipientAcc}
                            onChange={(e) => handleAccountInput(e.target.value)}
                            style={{ paddingRight: 48 }}
                          />
                          <button
                            type="button"
                            className={cx('contactsButton')}
                            aria-label="Chọn từ danh bạ"
                          >
                            <Icon name="contacts" className={cx('navIcon')} />
                          </button>
                        </div>
                      </div>

                      {/* Recipient name (resolved) */}
                      <div className={cx('fieldGroup')}>
                        <label className={cx('fieldLabel')}>Tên người nhận</label>
                        <div
                          className={cx('recipientNameBox', {
                            recipientNameBoxResolved: recipientResolved,
                          })}
                        >
                          <span
                            className={cx('recipientNameText', {
                              recipientNameTextResolved: recipientResolved,
                            })}
                          >
                            {recipientResolved
                              ? recipientName
                              : 'Nhập số tài khoản để kiểm tra...'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Amount */}
                    <div className={cx('fieldGroup')}>
                      <label className={cx('fieldLabel')} htmlFor="amount">
                        Số tiền chuyển
                      </label>
                      <div className={cx('amountInputWrapper')}>
                        <input
                          id="amount"
                          type="text"
                          className={cx('amountInput')}
                          placeholder="0"
                          value={amount}
                          onChange={handleAmountChange}
                        />
                        <span className={cx('amountCurrency')}>VND</span>
                      </div>
                      <div className={cx('quickAmountRow')}>
                        {QUICK_AMOUNTS.map(({ label, value }) => (
                          <button
                            key={value}
                            type="button"
                            className={cx('quickAmountButton')}
                            onClick={() => handleSetAmount(value)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div className={cx('fieldGroup')}>
                      <label className={cx('fieldLabel')} htmlFor="message">
                        Nội dung chuyển khoản
                      </label>
                      <textarea
                        id="message"
                        className={cx('messageTextarea')}
                        placeholder="Ví dụ: NGUYEN VAN A CHUYEN TIEN"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    {/* Submit */}
                    <button type="button" className={cx('submitButton')}>
                      Tiếp tục
                    </button>
                  </form>
                </div>
              </div>

              {/* ── Right Sidebar ── */}
              <div className={cx('sideColumn')}>
                {/* Recent Contacts */}
                <div className={cx('recentContactsCard')}>
                  <h3 className={cx('sideCardTitle')}>Người nhận gần đây</h3>
                  <div className={cx('contactList')}>
                    {RECENT_CONTACTS.map((contact) => (
                      <button
                        key={contact.id}
                        type="button"
                        className={cx('contactItem')}
                        onClick={() => handleContactSelect(contact)}
                      >
                        <img
                          src={contact.avatarUrl}
                          alt="Avatar"
                          className={cx('contactAvatar')}
                        />
                        <div className={cx('contactInfo')}>
                          <p className={cx('contactName')}>{contact.name}</p>
                          <p className={cx('contactBank')}>{contact.bank}</p>
                        </div>
                        <Icon name="chevron_right" className={cx('navIcon')} style={{ color: '#737685' }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Security Notice */}
                <div className={cx('securityCard')}>
                  <div className={cx('securityHeader')}>
                    <Icon
                      name="verified_user"
                      className={cx('navIcon')}
                      style={{ color: '#003d9b' }}
                    />
                    <span className={cx('securityLabel')}>Bảo mật đa lớp</span>
                  </div>
                  <p className={cx('securityText')}>
                    Mọi giao dịch tại ViệtBank đều được bảo vệ bởi công nghệ mã hóa AES-256 và xác
                    thực sinh trắc học Smart OTP.
                  </p>
                </div>

                {/* Promo Banner */}
                <div className={cx('promoBanner')}>
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQVrqVCvfjY_FKgvMTDLICzMtfz8EmJ_AipBaHalC8EygqCTAo6KVFzQhvvU3ScqmwHfrwFtrCPc_vw-m3plJZDe-Hp9Nt8OJsEryP1JBmWxZ1cqenI53Xg0i6HgzFCLZGTOB1yvGCVJ4T-w0wyDWdlDnXVRVxbCDg34sJ8pk38EtAXDntFBhBL9tT-v-qKUvXZqXrv1WWcHXuWKLDKI7uOoFc0P5RnUHFBOLeEd-yJvDk7WXS55NQwcJsvHWcxVihEJkFyVxh4-9A"
                    alt="Tiết kiệm Online"
                    className={cx('promoImage')}
                  />
                  <div className={cx('promoOverlay')}>
                    <p className={cx('promoTitle')}>Tiết kiệm Online</p>
                    <p className={cx('promoSubtitle')}>Lãi suất lên tới 7.5%/năm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ── Mobile BottomNavBar ── */}
      <nav className={cx('mobileBottomNav')} aria-label="Mobile navigation">
        <a href="#" className={cx('mobileNavItem')}>
          <Icon name="home" className={cx('navIcon')} />
          <span>Trang chủ</span>
        </a>
        <a href="#" className={cx('mobileNavItem', 'mobileNavItemActive')}>
          <Icon name="sync_alt" className={cx('navIcon')} />
          <span>Chuyển tiền</span>
        </a>
        <a href="#" className={cx('mobileNavItem')}>
          <Icon name="account_balance" className={cx('navIcon')} />
          <span>Tiết kiệm</span>
        </a>
        <a href="#" className={cx('mobileNavItem')}>
          <Icon name="credit_card" className={cx('navIcon')} />
          <span>Thẻ</span>
        </a>
      </nav>

      {/* ── Footer ── */}
      <footer className={cx('footer')}>
        <div className={cx('footerInner')}>
          <span className={cx('footerCopy')}>© 2024 ViệtBank. Bảo mật &amp; An toàn.</span>
          <div className={cx('footerLinks')}>
            <a href="#" className={cx('footerLink')}>Điều khoản</a>
            <a href="#" className={cx('footerLink')}>Liên hệ</a>
            <a href="#" className={cx('footerLink')}>Chi nhánh</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Transfer;