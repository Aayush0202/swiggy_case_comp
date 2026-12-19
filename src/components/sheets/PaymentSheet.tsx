import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck,
  Smartphone,
  CreditCard,
  Wallet,
  Banknote,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Plus,
  Lock,
} from 'lucide-react'
import { BottomSheet } from './BottomSheet'
import { PaymentMethod } from '@/types'
import { useUser } from '@/store/useUser'
import { cn, formatINR } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

interface PaymentSheetProps {
  open: boolean
  onClose: () => void
  amount: number
  initialMethod: PaymentMethod
  onPaymentComplete: (result: {
    method: PaymentMethod
    detail: string
    transactionId: string
  }) => void
}

type GatewayPhase = 'form' | 'processing' | 'failed' | 'success'

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', handle: 'aarav@okicici' },
  { id: 'phonepe', name: 'PhonePe', handle: 'aarav@ybl' },
  { id: 'paytm', name: 'Paytm UPI', handle: 'aarav@paytm' },
  { id: 'bhim', name: 'BHIM', handle: 'aarav@upi' },
]

export const PaymentSheet: React.FC<PaymentSheetProps> = ({
  open,
  onClose,
  amount,
  initialMethod,
  onPaymentComplete,
}) => {
  const { name, walletBalance, deductWallet, topUpWallet } = useUser()

  const [method, setMethod] = useState<PaymentMethod>(initialMethod)
  const [phase, setPhase] = useState<GatewayPhase>('form')
  const [simulateFail, setSimulateFail] = useState(false)
  const [txnId, setTxnId] = useState('')

  // UPI state
  const [upiApp, setUpiApp] = useState('gpay')
  const [upiId, setUpiId] = useState('aarav@okicici')

  // Card state
  const [cardNumber, setCardNumber] = useState('4532 8910 2234 8842')
  const [cardExpiry, setCardExpiry] = useState('12/28')
  const [cardCvv, setCardCvv] = useState('424')
  const [cardName, setCardName] = useState((name || 'AARAV SHARMA').toUpperCase())

  useEffect(() => {
    if (open) {
      setMethod(initialMethod)
      setPhase('form')
      setSimulateFail(false)
    }
  }, [open, initialMethod])

  const getPaymentDetail = (): string => {
    if (method === 'UPI') return upiId.trim() || 'aarav@okicici'
    if (method === 'Card') {
      const digits = cardNumber.replace(/\s+/g, '')
      return `•••• ${digits.slice(-4) || '8842'}`
    }
    if (method === 'Wallet') return 'Swiggy Money'
    return 'Pay on Delivery'
  }

  const handlePayNow = () => {
    if (method === 'UPI' && !upiId.includes('@')) {
      toast.error('Enter a valid fake UPI ID (e.g. name@okicici)')
      return
    }
    if (method === 'Card' && cardNumber.replace(/\D/g, '').length < 12) {
      toast.error('Enter at least 12 digits for test card')
      return
    }
    if (method === 'Wallet' && walletBalance < amount) {
      toast.error('Insufficient Swiggy Money balance — tap + Add ₹500')
      return
    }

    setPhase('processing')
    const generatedTxn =
      method === 'COD'
        ? `COD_SWG_${Math.floor(100000 + Math.random() * 899999)}`
        : `TXN_SWG_${Math.floor(100000 + Math.random() * 899999)}`

    setTimeout(() => {
      if (simulateFail && method !== 'COD') {
        setPhase('failed')
        return
      }
      if (method === 'Wallet') {
        deductWallet(amount)
      }
      setTxnId(generatedTxn)
      setPhase('success')

      setTimeout(() => {
        onPaymentComplete({
          method,
          detail: getPaymentDetail(),
          transactionId: generatedTxn,
        })
      }, 950)
    }, 1150)
  }

  return (
    <BottomSheet
      open={open}
      onClose={() => {
        if (phase !== 'processing') onClose()
      }}
      title="Swiggy Pay • Demo Checkout"
    >
      <AnimatePresence mode="wait">
        {phase === 'form' && (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Amount Banner */}
            <div className="rounded-2xl bg-[#1F1F1F] text-white p-3.5 flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1BA672] uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" /> Fake Payment Sandbox
                </span>
                <p className="text-xs text-white/75 mt-0.5">No real money or API is charged</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/70 font-semibold">Total Payable</p>
                <p className="text-lg font-extrabold text-[#FC8019]">{formatINR(amount)}</p>
              </div>
            </div>

            {/* Method Selector Tabs */}
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: 'UPI', label: 'UPI', icon: Smartphone },
                  { id: 'Card', label: 'Card', icon: CreditCard },
                  { id: 'Wallet', label: 'Wallet', icon: Wallet },
                  { id: 'COD', label: 'COD', icon: Banknote },
                ] as const
              ).map((item) => {
                const Icon = item.icon
                const active = method === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMethod(item.id)}
                    className={cn(
                      'py-2.5 px-1 rounded-xl border flex flex-col items-center gap-1 text-[11px] font-extrabold transition',
                      active
                        ? 'border-[#FF6A1A] bg-[#FFF4ED] text-[#FF6A1A]'
                        : 'border-black/10 bg-white text-[#4B5563]'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            {/* UPI Panel */}
            {method === 'UPI' && (
              <div className="space-y-3 bg-[#F6F6F8] p-3.5 rounded-2xl">
                <p className="text-xs font-extrabold text-[#1F1F1F]">Choose UPI App (Mock)</p>
                <div className="grid grid-cols-2 gap-2">
                  {UPI_APPS.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        setUpiApp(app.id)
                        setUpiId(app.handle)
                      }}
                      className={cn(
                        'p-2.5 rounded-xl border text-left text-xs font-bold transition',
                        upiApp === app.id
                          ? 'bg-white border-[#FF6A1A] text-[#1F1F1F] shadow-sm'
                          : 'bg-white/70 border-black/5 text-[#6B7280]'
                      )}
                    >
                      {app.name}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#4B5563] block mb-1">
                    UPI ID / VPA
                  </label>
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-black/10">
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okicici"
                      className="flex-1 text-xs font-semibold focus:outline-none"
                    />
                    <span className="text-[10px] font-extrabold text-[#1BA672]">VERIFIED</span>
                  </div>
                </div>
              </div>
            )}

            {/* Card Panel */}
            {method === 'Card' && (
              <div className="space-y-3 bg-[#F6F6F8] p-3.5 rounded-2xl">
                <div className="rounded-xl bg-gradient-to-br from-[#1F1F1F] to-[#3B332F] text-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] text-white/70 font-bold">
                    <span>TEST VISA DEBIT</span>
                    <Lock className="w-3.5 h-3.5 text-[#1BA672]" />
                  </div>
                  <p className="font-mono text-sm font-bold tracking-wider">
                    {cardNumber || '4532 •••• •••• 8842'}
                  </p>
                  <div className="flex justify-between text-[10px] text-white/80 font-semibold">
                    <span>{cardName || 'AARAV SHARMA'}</span>
                    <span>EXP {cardExpiry || '12/28'}</span>
                  </div>
                </div>

                <input
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Card Number"
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-mono font-semibold focus:outline-none focus:border-[#FF6A1A]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="px-3 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-mono font-semibold focus:outline-none focus:border-[#FF6A1A]"
                  />
                  <input
                    type="password"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="CVV"
                    className="px-3 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-mono font-semibold focus:outline-none focus:border-[#FF6A1A]"
                  />
                </div>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Cardholder Name"
                  className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-semibold focus:outline-none focus:border-[#FF6A1A]"
                />
              </div>
            )}

            {/* Swiggy Money Wallet Panel */}
            {method === 'Wallet' && (
              <div className="space-y-3 bg-[#F6F6F8] p-3.5 rounded-2xl">
                <div className="bg-white rounded-xl p-3 flex items-center justify-between border border-black/5">
                  <div>
                    <p className="text-[11px] font-bold text-[#6B7280]">Swiggy Money Balance</p>
                    <p className="text-lg font-extrabold text-[#1F1F1F]">
                      {formatINR(walletBalance)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      topUpWallet(500)
                      toast.success('Added ₹500 to Swiggy Money (Mock)')
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF4ED] text-[#FF6A1A] text-xs font-extrabold"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add ₹500
                  </button>
                </div>
                {walletBalance < amount && (
                  <p className="text-[11px] font-bold text-[#E23744]">
                    Balance is {formatINR(amount - walletBalance)} short. Tap + Add ₹500 above.
                  </p>
                )}
              </div>
            )}

            {/* COD Panel */}
            {method === 'COD' && (
              <div className="bg-[#F6F6F8] p-3.5 rounded-2xl text-xs text-[#4B5563] leading-relaxed">
                <p className="font-extrabold text-[#1F1F1F] mb-1">Cash / QR on Delivery</p>
                Pay <strong className="text-[#1F1F1F]">{formatINR(amount)}</strong> in cash or scan
                the Swiggy rider&apos;s UPI QR when your meal arrives at your hostel gate.
              </div>
            )}

            {/* Optional failure simulation toggle for pitch demos */}
            {method !== 'COD' && (
              <label className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F6F6F8] cursor-pointer text-[11px] text-[#6B7280]">
                <span>Demo option: Simulate payment failure</span>
                <input
                  type="checkbox"
                  checked={simulateFail}
                  onChange={(e) => setSimulateFail(e.target.checked)}
                  className="accent-[#FF6A1A]"
                />
              </label>
            )}

            <button
              type="button"
              onClick={handlePayNow}
              className="w-full py-3.5 rounded-2xl bg-[#1BA672] text-white font-extrabold text-sm shadow-card active:scale-[0.98] transition"
            >
              {method === 'COD'
                ? `Confirm COD Order (${formatINR(amount)})`
                : `Pay ${formatINR(amount)} via ${method === 'Wallet' ? 'Swiggy Money' : method}`}
            </button>
          </motion.div>
        )}

        {phase === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-10 flex flex-col items-center text-center space-y-3"
          >
            <div className="w-16 h-16 rounded-full bg-[#FFF4ED] text-[#FF6A1A] flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-base font-extrabold text-[#1F1F1F]">
              {method === 'COD' ? 'Confirming order...' : `Processing ${method} payment...`}
            </h3>
            <p className="text-xs text-[#6B7280] max-w-[240px]">
              Simulating secure Swiggy Pay authorization for {formatINR(amount)}. Please wait.
            </p>
          </motion.div>
        )}

        {phase === 'failed' && (
          <motion.div
            key="failed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-8 flex flex-col items-center text-center space-y-3"
          >
            <div className="w-16 h-16 rounded-full bg-[#E23744]/10 text-[#E23744] flex items-center justify-center">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-base font-extrabold text-[#1F1F1F]">Payment Declined (Demo)</h3>
            <p className="text-xs text-[#6B7280] max-w-[250px]">
              Your mock bank declined the request. Uncheck &quot;Simulate payment failure&quot; or
              retry now.
            </p>
            <div className="flex gap-2 w-full pt-2">
              <button
                type="button"
                onClick={() => setPhase('form')}
                className="flex-1 py-3 rounded-xl border border-black/10 text-xs font-extrabold"
              >
                Change Method
              </button>
              <button
                type="button"
                onClick={() => {
                  setSimulateFail(false)
                  setPhase('form')
                }}
                className="flex-1 py-3 rounded-xl bg-[#FF6A1A] text-white text-xs font-extrabold"
              >
                Retry Payment
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 flex flex-col items-center text-center space-y-3"
          >
            <div className="w-16 h-16 rounded-full bg-[#1BA672]/15 text-[#1BA672] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-lg font-extrabold text-[#1F1F1F]">
              {method === 'COD' ? 'Order Confirmed!' : 'Payment Successful!'}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {formatINR(amount)} via <strong className="text-[#1F1F1F]">{getPaymentDetail()}</strong>
            </p>
            <span className="px-3 py-1 rounded-full bg-[#F6F6F8] font-mono text-[11px] font-bold text-[#1BA672]">
              {txnId}
            </span>
            <p className="text-[11px] text-[#6B7280] animate-pulse">
              Sending order to kitchen...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </BottomSheet>
  )
}

