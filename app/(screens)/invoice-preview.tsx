import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Share2, Download, Printer, Phone, MapPin, FileText, CheckCircle2, Clock, MessageCircle, Copy, QrCode } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount } from '../../lib/constants';

const MOCK_INVOICE = {
  business: { name: 'Al-Amin General Store', address: '123 Main Road, Dhanmondi', phone: '+880 1712-345678', logoUrl: null, initials: 'AG' },
  invoiceNumber: 'INV-2025-0042',
  date: '2025-03-04',
  dueDate: '2025-03-18',
  status: 'partial' as const,
  type: 'sale' as const,
  party: { name: 'Rahim Traders', address: '45 Station Road, Chittagong', phone: '+880 1811-987654', type: 'Customer' as const, whatsappNumber: '+8801811987654' },
  items: [
    { id: 'l1', name: 'Mum Water 1L', qty: 10, unit: 'pcs', rate: 3000, amount: 30000 },
    { id: 'l2', name: 'Rice (5kg)', qty: 5, unit: 'bag', rate: 45000, amount: 225000 },
    { id: 'l3', name: 'Sugar (1kg)', qty: 20, unit: 'kg', rate: 8000, amount: 160000 },
  ],
  subtotal: 415000,
  discountAmount: 15000,
  discountPercent: 3.6,
  taxAmount: 0,
  taxPercent: 0,
  additionalCharges: 5000,
  additionalChargesLabel: 'Delivery Charge',
  totalAmount: 405000,
  paymentMode: 'cash' as const,
  paidAmount: 200000,
  balanceDue: 205000,
  notes: 'Payment due within 14 days. Thank you for your business!',
};

const statusConfig = {
  paid: { label: 'Paid', color: '#ecfdf5', txtColor: '#047857', icon: CheckCircle2, border: '#059669' },
  partial: { label: 'Partial', color: '#fffbeb', txtColor: '#b45309', icon: Clock, border: '#d97706' },
  unpaid: { label: 'Unpaid', color: '#fef2f2', txtColor: '#b91c1c', icon: Clock, border: '#dc2626' },
};

export default function InvoicePreviewScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const inv = MOCK_INVOICE;
  const statusCfg = statusConfig[inv.status];
  const StatusIcon = statusCfg.icon;

  const formatDate = (dateStr: string) => new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Invoice Preview</Text>
        <View style={[s.headerBadge, { backgroundColor: statusCfg.color }]}>
          <StatusIcon size={12} color={statusCfg.txtColor} />
          <Text style={[s.badgeTxt, { color: statusCfg.txtColor }]}>{statusCfg.label}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.card}>
          {inv.status !== 'partial' && (
            <View style={[s.stamp, { borderColor: statusCfg.border }]}>
              <Text style={[s.stampTxt, { color: statusCfg.txtColor }]}>{inv.status === 'paid' ? 'PAID' : 'UNPAID'}</Text>
            </View>
          )}
          <View style={s.busHeader}>
            <View style={s.logoBox}><Text style={s.logoTxt}>{inv.business.initials}</Text></View>
            <View style={s.busInfo}>
              <Text style={s.busName}>{inv.business.name}</Text>
              <View style={s.busRow}><MapPin size={12} color="#6b7280" /><Text style={s.busSub}>{inv.business.address}</Text></View>
              <View style={s.busRow}><Phone size={12} color="#6b7280" /><Text style={s.busSub}>{inv.business.phone}</Text></View>
            </View>
          </View>
        </View>

        <View style={s.card}>
          <View style={s.invTitleRow}>
            <FileText size={16} color="#059669" />
            <Text style={s.invTitleTxt}>TAX INVOICE</Text>
          </View>
          <View style={s.metaGrid}>
            <View style={s.metaCol}><Text style={s.metaLbl}>INVOICE NO.</Text><Text style={s.metaVal}>{inv.invoiceNumber}</Text></View>
            <View style={s.metaCol}><Text style={s.metaLbl}>DATE</Text><Text style={s.metaVal}>{formatDate(inv.date)}</Text></View>
            <View style={s.metaCol}><Text style={s.metaLbl}>DUE DATE</Text><Text style={s.metaVal}>{formatDate(inv.dueDate)}</Text></View>
            <View style={s.metaCol}><Text style={s.metaLbl}>TYPE</Text><Text style={[s.metaVal, { textTransform: 'capitalize' }]}>{inv.type}</Text></View>
          </View>
        </View>

        <View style={s.card}>
          <Text style={s.metaLbl}>BILL TO</Text>
          <Text style={[s.busName, { marginTop: 4 }]}>{inv.party.name}</Text>
          <View style={s.busRow}><MapPin size={12} color="#6b7280" /><Text style={s.busSub}>{inv.party.address}</Text></View>
          <View style={s.busRow}><Phone size={12} color="#6b7280" /><Text style={s.busSub}>{inv.party.phone}</Text></View>
        </View>

        <View style={[s.card, { padding: 0, overflow: 'hidden' }]}>
          <View style={s.tableHeader}>
            <Text style={[s.thTxt, { flex: 0.5 }]}>#</Text>
            <Text style={[s.thTxt, { flex: 2.5 }]}>Item</Text>
            <Text style={[s.thTxt, { flex: 1, textAlign: 'right' }]}>Qty</Text>
            <Text style={[s.thTxt, { flex: 1.5, textAlign: 'right' }]}>Amount</Text>
          </View>
          {inv.items.map((item, idx) => (
            <View key={item.id}>
              <View style={[s.tableRow, idx % 2 === 1 && { backgroundColor: '#f9fafb' }]}>
                <Text style={[s.trNum, { flex: 0.5 }]}>{idx + 1}</Text>
                <View style={{ flex: 2.5 }}>
                  <Text style={s.trName}>{item.name}</Text>
                  <Text style={s.trUnit}>{item.unit} @ {formatAmount(item.rate)}</Text>
                </View>
                <Text style={[s.trQty, { flex: 1, textAlign: 'right' }]}>{item.qty}</Text>
                <Text style={[s.trAmt, { flex: 1.5, textAlign: 'right' }]}>{formatAmount(item.amount)}</Text>
              </View>
              {idx < inv.items.length - 1 && <View style={s.divider} />}
            </View>
          ))}
        </View>

        <View style={s.card}>
          <View style={s.bdRow}><Text style={s.bdLabel}>Subtotal</Text><Text style={s.bdVal}>{formatAmount(inv.subtotal)}</Text></View>
          {inv.discountAmount > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>Discount ({inv.discountPercent}%)</Text><Text style={[s.bdVal, { color: '#059669' }]}>-{formatAmount(inv.discountAmount)}</Text></View>}
          {inv.taxAmount > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>Tax ({inv.taxPercent}%)</Text><Text style={s.bdVal}>{formatAmount(inv.taxAmount)}</Text></View>}
          {inv.additionalCharges > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>{inv.additionalChargesLabel}</Text><Text style={s.bdVal}>{formatAmount(inv.additionalCharges)}</Text></View>}
          <View style={s.divider} />
          <View style={s.gtRow}>
            <Text style={s.gtLabel}>GRAND TOTAL</Text>
            <Text style={s.gtVal}>{formatAmount(inv.totalAmount)}</Text>
          </View>
        </View>

        <View style={s.card}>
          <Text style={s.metaLbl}>PAYMENT DETAILS</Text>
          <View style={[s.bdRow, { marginTop: 8 }]}><Text style={s.bdLabel}>Payment Mode</Text><Text style={[s.bdVal, { textTransform: 'capitalize' }]}>{inv.paymentMode.replace('_', ' ')}</Text></View>
          <View style={s.bdRow}><Text style={s.bdLabel}>Amount Paid</Text><Text style={[s.bdVal, { color: '#059669' }]}>{formatAmount(inv.paidAmount)}</Text></View>
          <View style={s.divider} />
          <View style={[s.bdRow, { marginTop: 8 }]}><Text style={s.bdLabelDue}>Balance Due</Text><Text style={[s.bdValDue, inv.balanceDue > 0 ? { color: '#ea580c' } : { color: '#059669' }]}>{formatAmount(inv.balanceDue)}</Text></View>
        </View>

        {inv.notes && (
          <View style={s.card}>
            <Text style={s.metaLbl}>NOTES</Text>
            <Text style={s.notesTxt}>{inv.notes}</Text>
          </View>
        )}

        <Text style={s.watermark}>Generated by <Text style={s.watermarkBold}>HelloKhata</Text></Text>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={s.footerRowOut}>
          <Pressable style={s.footerBtnGhost}><Copy size={14} color="#059669" /><Text style={s.footerBtnTxtGhost}>Duplicate</Text></Pressable>
          <Pressable style={s.footerBtnGhost}><MessageCircle size={14} color="#16a34a" /><Text style={[s.footerBtnTxtGhost, { color: '#16a34a' }]}>Send via WhatsApp</Text></Pressable>
        </View>
        <View style={s.footerRowIn}>
          <Pressable style={s.footerBtnOut}><Printer size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>Print</Text></Pressable>
          <Pressable style={s.footerBtnOut}><Download size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>PDF</Text></Pressable>
          <Pressable style={s.footerBtn}><Share2 size={16} color="#ffffff" /><Text style={s.footerBtnTxt}>Share</Text></Pressable>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  headerBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeTxt: { fontSize: 12, fontWeight: '500' },
  scroll: { padding: 16, paddingBottom: 120 },
  card: { backgroundColor: '#ffffff', borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  stamp: { position: 'absolute', top: 16, right: 16, borderWidth: 2, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, transform: [{ rotate: '12deg' }], opacity: 0.4 },
  stampTxt: { fontSize: 14, fontWeight: '900', letterSpacing: 2 },
  busHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  logoBox: { width: 56, height: 56, borderRadius: 12, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center' },
  logoTxt: { fontSize: 18, fontWeight: '700', color: '#ffffff' },
  busInfo: { flex: 1 },
  busName: { fontSize: 16, fontWeight: '700', color: '#111827' },
  busRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  busSub: { fontSize: 12, color: '#6b7280' },
  invTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  invTitleTxt: { fontSize: 14, fontWeight: '600', color: '#047857', letterSpacing: 0.5 },
  metaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  metaCol: { width: '45%' },
  metaLbl: { fontSize: 10, fontWeight: '600', color: '#9ca3af', letterSpacing: 0.5, marginBottom: 4 },
  metaVal: { fontSize: 14, fontWeight: '500', color: '#111827' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#059669', paddingHorizontal: 16, paddingVertical: 10 },
  thTxt: { fontSize: 10, fontWeight: '600', color: '#ffffff', textTransform: 'uppercase', letterSpacing: 0.5 },
  tableRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center' },
  trNum: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  trName: { fontSize: 14, fontWeight: '500', color: '#111827' },
  trUnit: { fontSize: 10, color: '#6b7280' },
  trQty: { fontSize: 14, color: '#111827' },
  trAmt: { fontSize: 14, fontWeight: '600', color: '#111827' },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 8 },
  bdRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  bdLabel: { fontSize: 14, color: '#6b7280' },
  bdVal: { fontSize: 14, fontWeight: '500', color: '#111827' },
  gtRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  gtLabel: { fontSize: 14, fontWeight: '700', color: '#111827' },
  gtVal: { fontSize: 24, fontWeight: '700', color: '#047857' },
  bdLabelDue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  bdValDue: { fontSize: 18, fontWeight: '700' },
  notesTxt: { fontSize: 14, color: '#4b5563', lineHeight: 20 },
  watermark: { textAlign: 'center', fontSize: 10, color: '#9ca3af', marginTop: 8 },
  watermarkBold: { fontWeight: '600', color: '#059669' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingHorizontal: 16, paddingTop: 10 },
  footerRowOut: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  footerBtnGhost: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#ecfdf5' },
  footerBtnTxtGhost: { fontSize: 12, fontWeight: '500', color: '#059669' },
  footerRowIn: { flexDirection: 'row', gap: 10 },
  footerBtnOut: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxtOut: { fontSize: 14, fontWeight: '500', color: '#374151' },
  footerBtn: { flex: 1, height: 44, borderRadius: 12, backgroundColor: '#059669', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxt: { fontSize: 14, fontWeight: '500', color: '#ffffff' },
});
