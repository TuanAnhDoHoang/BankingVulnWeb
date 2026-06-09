// dashboard.tsx
import React, { useState, useEffect } from 'react';
import classNames from 'classnames/bind';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getUserData, type UserData } from '../../services/authStorage';
import {
  faGauge,
  faExchangeAlt,
  faReceipt,
  faCreditCard,
  faCog,
  faPaperPlane,
  faQrcode,
  faMobileAlt,
  faEllipsisH,
  faShoppingBag,
  faUniversity,
  faUtensils,
  faBolt,
  faWallet,
  faBell,
  faQuestionCircle,
  faSignOutAlt,
  faArrowRight,
  faShieldAlt,
  faLock,
  faBars,
  faEye,
  faEyeSlash,
  faArrowTrendUp,
  faArrowTrendDown,
  faPiggyBank,
} from '@fortawesome/free-solid-svg-icons';
import styles from './Dashboard.module.scss';
import { Link } from 'react-router-dom';

const cx = classNames.bind(styles);

// ─── Types ────────────────────────────────────────────────────────────────────
interface NavItem {
  icon: string;
  label: string;
  href: string;
  active?: boolean;
}

interface QuickAction {
  icon: string;
  label: string;
  variant: 'send' | 'qr' | 'topup' | 'more';
  onClick?: () => void;
}

interface Transaction {
  id: string;
  icon: string;
  iconVariant?: 'default' | 'primary';
  name: string;
  datetime: string;
  amount: string;
  positive?: boolean;
  status: 'completed' | 'completedGreen' | 'pending';
  statusLabel: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const navItems: NavItem[] = [
  { icon: 'dashboard', label: 'Tổng quan', href: '/dashboard', active: true },
  { icon: 'sync_alt', label: 'Chuyển khoản', href: '/transfer' },
  { icon: 'receipt_long', label: 'Lịch sử', href: '#' },
  { icon: 'credit_card', label: 'Thẻ của tôi', href: '#' },
  { icon: 'settings', label: 'Cài đặt', href: '/profile' },
];

const quickActions: QuickAction[] = [
  { icon: 'send', label: 'Gửi tiền', variant: 'send' },
  { icon: 'qr_code_scanner', label: 'Quét QR', variant: 'qr' },
  { icon: 'smartphone', label: 'Nạp thẻ', variant: 'topup' },
  { icon: 'more_horiz', label: 'Khác', variant: 'more' },
];

const transactions: Transaction[] = [
  {
    id: '1',
    icon: 'shopping_bag',
    name: 'Siêu thị VinMart',
    datetime: '14:20 • 20 Tháng 5, 2024',
    amount: '-450.000 ₫',
    status: 'completed',
    statusLabel: 'Đã hoàn thành',
  },
  {
    id: '2',
    icon: 'account_balance',
    iconVariant: 'primary',
    name: 'Chuyển khoản từ: Trần Thị B',
    datetime: '09:15 • 20 Tháng 5, 2024',
    amount: '+5.000.000 ₫',
    positive: true,
    status: 'completedGreen',
    statusLabel: 'Đã hoàn thành',
  },
  {
    id: '3',
    icon: 'restaurant',
    name: 'Starbucks Coffee',
    datetime: '08:00 • 20 Tháng 5, 2024',
    amount: '-120.000 ₫',
    status: 'pending',
    statusLabel: 'Đang xử lý',
  },
  {
    id: '4',
    icon: 'bolt',
    name: 'Thanh toán tiền điện EVN',
    datetime: '23:45 • 19 Tháng 5, 2024',
    amount: '-1.240.000 ₫',
    status: 'completed',
    statusLabel: 'Đã hoàn thành',
  },
];

const iconMap: Record<string, any> = {
  dashboard: faGauge,
  sync_alt: faExchangeAlt,
  receipt_long: faReceipt,
  credit_card: faCreditCard,
  settings: faCog,
  send: faPaperPlane,
  qr_code_scanner: faQrcode,
  smartphone: faMobileAlt,
  more_horiz: faEllipsisH,
  shopping_bag: faShoppingBag,
  account_balance: faUniversity,
  restaurant: faUtensils,
  bolt: faBolt,
  payments: faWallet,
  notifications: faBell,
  help: faQuestionCircle,
  logout: faSignOutAlt,
  arrow_forward: faArrowRight,
  shield: faShieldAlt,
  lock: faLock,
  menu: faBars,
  visibility: faEye,
  visibility_off: faEyeSlash,
  trending_up: faArrowTrendUp,
  trending_down: faArrowTrendDown,
  savings: faPiggyBank,
};

// ─── Icon Helper ─────────────────────────────────────────────────────────────
const Icon: React.FC<{ name: string; className?: string }> = ({ name, className }) => (
  <FontAwesomeIcon icon={iconMap[name] ?? faGauge} className={cx('icon', className)} />
);

// ─── Sidebar ─────────────────────────────────────────────────────────────────
const Sidebar: React.FC<{ userData: UserData | null }> = ({ userData }) => (
  <aside className={cx('sidebar')}>
    <div className={cx('sidebarLogo')}>
      <h1>ViệtBank</h1>
    </div>

    <nav className={cx('sidebarNav')}>
      {navItems.map((item) => (
        item.href.startsWith('/') ? (
          <Link
            key={item.label}
            to={item.href}
            className={cx({ navItemActive: item.active, navItem: !item.active })}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ) : (
          <a
            key={item.label}
            href={item.href}
            className={cx({ navItemActive: item.active, navItem: !item.active })}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </a>
        )
      ))}
    </nav>

    <div className={cx('sidebarFooter')}>
      <div className={cx('sidebarUser')}>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVmn44cFCUdznde0LYmMlAJ0L9-DNW4OU_FJ2dpj38efIpRWdLxnuONltiFzcfEZRajJHtbujrBqCrumaRC-wdc4FqSAysrsc9zSgcxqbpmu_zBWaQLLKHmRiA5YF8s4unxQCt6bGu3i3feZNUiYhCKMxf8NT-sKaTtyTY1g4qEvmi4IQlmZAnaVBB0wCn9hPisTMJxLiUT_PRTXCalVeiDEtq26z3qGI9mOK0pCaZp_GtXs1tfmqXrqkzaAYUKDU4dBnwHIFho3g"
          alt={userData?.username || 'User'}
          className={cx('sidebarAvatar')}
        />
        <div>
          <p className={cx('sidebarUserName')}>{userData?.username || 'Người dùng'}</p>
          <p className={cx('sidebarUserRole')}>Khách hàng ưu tiên</p>
        </div>
      </div>

      <button className={cx('logoutButton')}>
        <Icon name="logout" />
        Đăng xuất
      </button>
    </div>
  </aside>
);

// ─── Header ──────────────────────────────────────────────────────────────────
const Header: React.FC = () => (
  <header className={cx('header')}>
    <div className={cx('headerLeft')}>
      <button className={cx('menuButton')} aria-label="Open menu">
        <Icon name="menu" />
      </button>
      <span className={cx('headerBrand')}>ViệtBank</span>

      <nav className={cx('headerNav')}>
        <a href="#" className={cx('headerNavLinkActive')}>Trang chủ</a>
        <Link to="/transfer" className={cx('headerNavLink')}>Chuyển tiền</Link>
        <a href="#" className={cx('headerNavLink')}>Tiết kiệm</a>
        <a href="#" className={cx('headerNavLink')}>Thanh toán</a>
      </nav>
    </div>

    <div className={cx('headerActions')}>
      <button className={cx('headerIconButton')} aria-label="Notifications">
        <Icon name="notifications" />
      </button>
      <button className={cx('headerIconButton')} aria-label="Help">
        <Icon name="help" />
      </button>
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9GVixZutDC49igDXF-Pv3YA1865F17nhOzf9La-XGKwYlhnajkZf2WqOUeRyPsad9UrD2mevgE9ewch55ZVbL7ic3bwaikBUCCM-wSYe5oGZjOZOAu-EhVh5emlbpjd_Iup9HaU33hlZ5bCtHpfJX8IjC6F9Z14AGCB_LxYxqJwAtAHxFu-6L_lkHUdMjnEbByzsMr_uFp5mDiz_DxhnSaFxAW5HEnJvEUUuDEVXWE0fURvM7HKK8zD_MLNKMAQeWEPic-RR9gbA"
        alt="Ảnh đại diện người dùng"
        className={cx('headerUserAvatar')}
      />
    </div>
  </header>
);

// ─── Balance Card ─────────────────────────────────────────────────────────────
const BalanceCard: React.FC<{ userData: UserData | null }> = ({ userData }) => {
  const [visible, setVisible] = useState(true);
  const balance = userData?.balance ?? 0;
  const originalBalance = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(balance);
  const hiddenBalance = '••••••••••';

  return (
    <div className={cx('balanceCard')}>
      <div className={cx('balanceCardBg')}>
        <Icon name="payments" />
      </div>

      <div className={cx('balanceCardContent')}>
        <div className={cx('balanceCardTop')}>
          <div>
            <p className={cx('balanceLabel')}>Số dư khả dụng</p>
            <h3 className={cx('balanceAmount')}>
              {visible ? originalBalance : hiddenBalance}
            </h3>
          </div>
          <button
            className={cx('balanceToggle')}
            onClick={() => setVisible((v) => !v)}
            aria-label="Toggle balance visibility"
          >
            <Icon name={visible ? 'visibility' : 'visibility_off'} />
          </button>
        </div>

        <div className={cx('balanceStats')}>
          <div className={cx('balanceStat')}>
            <div className={cx('balanceStatIcon')}>
              <Icon name="trending_up" />
            </div>
            <div>
              <span className={cx('balanceStatLabel')}>Thu nhập tháng này</span>
              <p className={cx('balanceStatValue')}>+45.200.000 ₫</p>
            </div>
          </div>

          <div className={cx('balanceStat')}>
            <div className={cx('balanceStatIcon')}>
              <Icon name="trending_down" />
            </div>
            <div>
              <span className={cx('balanceStatLabel')}>Chi tiêu tháng này</span>
              <p className={cx('balanceStatValue')}>-12.850.000 ₫</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Quick Actions Card ───────────────────────────────────────────────────────
const QuickActionsCard: React.FC = () => (
  <div className={cx('quickActionsCard')}>
    <p className={cx('quickActionsTitle')}>Thao tác nhanh</p>
    <div className={cx('quickActionsGrid')}>
      {quickActions.map((action) => (
        <button
          key={action.variant}
          className={cx(`quickAction${action.variant.charAt(0).toUpperCase() + action.variant.slice(1)}`)}
          onClick={action.onClick}
        >
          <Icon name={action.icon} />
          <span className={cx('actionLabel')}>{action.label}</span>
        </button>
      ))}
    </div>
  </div>
);

// ─── Transaction Item ─────────────────────────────────────────────────────────
const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const badgeClass = {
    completed: 'badgeCompleted',
    completedGreen: 'badgeCompletedGreen',
    pending: 'badgePending',
  }[transaction.status];

  return (
    <div className={cx('transactionItem')}>
      <div className={cx('transactionLeft')}>
        <div
          className={cx({
            transactionIconPrimary: transaction.iconVariant === 'primary',
            transactionIcon: transaction.iconVariant !== 'primary',
          })}
        >
          <Icon name={transaction.icon} />
        </div>
        <div>
          <p className={cx('transactionName')}>{transaction.name}</p>
          <p className={cx('transactionDate')}>{transaction.datetime}</p>
        </div>
      </div>

      <div className={cx('transactionRight')}>
        <p
          className={cx({
            transactionAmountPositive: transaction.positive,
            transactionAmount: !transaction.positive,
          })}
        >
          {transaction.amount}
        </p>
        <span className={cx(badgeClass)}>{transaction.statusLabel}</span>
      </div>
    </div>
  );
};

// ─── Transactions Card ────────────────────────────────────────────────────────
const TransactionsCard: React.FC = () => (
  <div className={cx('transactionsCard')}>
    <div className={cx('transactionsHeader')}>
      <h3 className={cx('transactionsTitle')}>Giao dịch gần đây</h3>
      <a href="#" className={cx('transactionsViewAll')}>Xem tất cả</a>
    </div>
    <div className={cx('transactionList')}>
      {transactions.map((tx) => (
        <TransactionItem key={tx.id} transaction={tx} />
      ))}
    </div>
  </div>
);

// ─── Savings Card ─────────────────────────────────────────────────────────────
const SavingsCard: React.FC = () => (
  <div className={cx('savingsCard')}>
    <div className={cx('savingsHeader')}>
      <p className={cx('savingsLabel')}>Tiết kiệm mục tiêu</p>
      <Icon name="savings" />
    </div>
    <p className={cx('savingsTitle')}>Mua ô tô mới</p>
    <div className={cx('savingsProgressTrack')}>
      <div className={cx('savingsProgressFill')} style={{ width: '65%' }} />
    </div>
    <div className={cx('savingsFooter')}>
      <span>65% hoàn thành</span>
      <span>800tr / 1.2 tỷ</span>
    </div>
  </div>
);

// ─── Insight Card ─────────────────────────────────────────────────────────────
const InsightCard: React.FC = () => (
  <div className={cx('insightCard')}>
    <div className={cx('insightImageWrapper')}>
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWtGylug9D0EIxSxCugt3MKuxFm8uTv05pJokcS8kUUiV8b5wc35NzzWMTuthPxOp2DnLRLZrcTvS438Gsf8eKg7vDLoKarJ8NzeaHPJ69790l8qHOjQkuYUiBqLUyFCUIjBDo74Nao6nLvs2nG2qcc31CCd9XrMmi5y11nYwZuP5oz2te420dZuY7eyfG-2xIwJl6MXPlGF8yND2DxmM5N8BFTYXeZUkPbdj3WqANMhQy0NS7G6QspfA_2nyUBFWZvKG8QLB1K64"
        alt="Financial advice banner"
        className={cx('insightImage')}
      />
    </div>
    <p className={cx('insightTagline')}>Mẹo tài chính</p>
    <p className={cx('insightBody')}>
      Tối ưu hóa lãi suất kép với gói tiết kiệm linh hoạt mới từ ViệtBank.
    </p>
    <button className={cx('insightCta')}>
      Tìm hiểu ngay <Icon name="arrow_forward" />
    </button>
  </div>
);

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer: React.FC = () => (
  <footer className={cx('footer')}>
    <div className={cx('footerInner')}>
      <div className={cx('footerBrand')}>© 2024 ViệtBank. Bảo mật &amp; An toàn.</div>
      <div className={cx('footerLinks')}>
        <a href="#" className={cx('footerLink')}>Điều khoản</a>
        <a href="#" className={cx('footerLink')}>Liên hệ</a>
        <a href="#" className={cx('footerLink')}>Chi nhánh</a>
      </div>
      <div className={cx('footerIcons')}>
        <Icon name="shield" />
        <Icon name="lock" />
      </div>
    </div>
  </footer>
);

// ─── FAB ──────────────────────────────────────────────────────────────────────
const FAB: React.FC = () => (
  <button className={cx('fab')} aria-label="Quick transaction">
    <Icon name="add" />
  </button>
);

// ─── Dashboard Page ───────────────────────────────────────────────────────────
const Dashboard: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const user = getUserData();
    setUserData(user);
  }, []);

  return (
  <div className={cx('pageWrapper')}>
    <Sidebar userData={userData} />

    <main className={cx('main')}>
      <Header />

      <div className={cx('canvas')}>
        {/* Welcome */}
        <section className={cx('welcomeSection')}>
          <h2 className={cx('welcomeTitle')}>Chào buổi sáng, {userData?.username}!</h2>
          <p className={cx('welcomeSubtitle')}>
            Hôm nay là một ngày tuyệt vời để quản lý tài chính của bạn.
          </p>
        </section>

        {/* Bento Grid */}
        <div className={cx('bentoGrid')}>
          <BalanceCard userData={userData} />
          <QuickActionsCard />
          <TransactionsCard />
          <div className={cx('rightColumn')}>
            <SavingsCard />
            <InsightCard />
          </div>
        </div>
      </div>

      <Footer />
    </main>

    <FAB />
  </div>
  );
};

export default Dashboard;