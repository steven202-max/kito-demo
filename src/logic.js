import { tenantWallet, merchantWallet, vouchers } from "./data.js";

export function payRent(amount) {
  const points = amount * 0.03; // 3%
  tenantWallet.points += points;
  return points;
}

export function createVoucher(points) {
  if (tenantWallet.points < points) return null;

  const voucher = {
    code: "VCHR" + Math.floor(Math.random() * 99999),
    points,
    redeemed: false,
  };

  tenantWallet.points -= points;
  vouchers.push(voucher);
  return voucher;
}

export function redeemVoucher(code) {
  const voucher = vouchers.find((v) => v.code === code && !v.redeemed);
  if (!voucher) return null;

  voucher.redeemed = true;

  const payout = voucher.points * 0.7; // merchant reimbursement
  const profit = voucher.points * 0.3; // Kito profit

  merchantWallet.redeemed_points += voucher.points;

  return { payout, profit };
}

export default {
  payRent,
  createVoucher,
  redeemVoucher,
};
