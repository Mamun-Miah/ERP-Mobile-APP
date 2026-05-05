import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Upload, FileSpreadsheet, Users, Package, ArrowLeftRight, Check, FileText, AlertCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type ImportStep = 'select-type' | 'upload-file' | 'map-columns' | 'importing' | 'success';
type DataType = 'transactions' | 'parties' | 'items' | null;

const DATA_TYPES = [
  { id: 'transactions' as DataType, label: 'Transactions', icon: ArrowLeftRight, iconColor: '#059669', bg: '#ecfdf5', desc: 'Import sales, purchases, and payments', fields: ['Date', 'Type', 'Party', 'Amount', 'Payment Mode'] },
  { id: 'parties' as DataType, label: 'Parties', icon: Users, iconColor: '#7c3aed', bg: '#f5f3ff', desc: 'Import customer and supplier contacts', fields: ['Name', 'Phone', 'Type', 'Balance', 'Address'] },
  { id: 'items' as DataType, label: 'Items', icon: Package, iconColor: '#d97706', bg: '#fffbeb', desc: 'Import product inventory data', fields: ['Name', 'Sale Price', 'Purchase Price', 'Stock', 'Category'] },
];

const STEPS: { key: ImportStep; label: string; num: number }[] = [
  { key: 'select-type', label: 'Type', num: 1 },
  { key: 'upload-file', label: 'Upload', num: 2 },
  { key: 'map-columns', label: 'Map', num: 3 },
  { key: 'importing', label: 'Import', num: 4 },
];

export default function ImportDataScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [step, setStep] = useState<ImportStep>('select-type');
  const [selectedType, setSelectedType] = useState<DataType>(null);
  const [fileName, setFileName] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  const [spinAnim] = useState(new Animated.Value(0));

  const selectedDataType = DATA_TYPES.find((d) => d.id === selectedType);
  const currentStepIdx = STEPS.findIndex((s) => s.key === step);

  const isStepActive = (key: ImportStep) => STEPS.findIndex((s) => s.key === key) <= currentStepIdx;

  const startImport = useCallback(() => {
    setStep('importing');
    setUploadProgress(0);
  }, []);

  useEffect(() => {
    if (step === 'importing') {
      Animated.loop(Animated.timing(spinAnim, { toValue: 1, duration: 1000, useNativeDriver: true })).start();

      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('success');
            return 100;
          }
          return prev + Math.random() * 15 + 5;
        });
      }, 400);
      return () => clearInterval(interval);
    }
  }, [step, spinAnim]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleFileSelect = () => {
    setFileName('data_export_2026.csv');
    Alert.alert('Success', 'File selected successfully');
  };

  const handleReset = () => {
    setStep('select-type');
    setSelectedType(null);
    setUploadProgress(0);
    setFileName('');
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={step === 'select-type' || step === 'success' ? () => router.back() : handleReset} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Import Data</Text>
      </View>

      {/* Progress Stepper */}
      <View style={s.stepperWrap}>
        {STEPS.map((sItem, idx) => (
          <View key={sItem.key} style={s.stepItem}>
            <View style={[s.stepNum, isStepActive(sItem.key) ? s.stepNumActive : s.stepNumInactive]}>
              {isStepActive(sItem.key) && idx < currentStepIdx ? (
                <Check size={12} color="#ffffff" />
              ) : (
                <Text style={[s.stepNumTxt, isStepActive(sItem.key) ? { color: '#ffffff' } : { color: '#9ca3af' }]}>{sItem.num}</Text>
              )}
            </View>
            <Text style={[s.stepLbl, isStepActive(sItem.key) ? { color: '#059669' } : { color: '#9ca3af' }]}>{sItem.label}</Text>
            {idx < STEPS.length - 1 && (
              <View style={[s.stepLine, idx < currentStepIdx ? { backgroundColor: '#059669' } : { backgroundColor: '#e5e7eb' }]} />
            )}
          </View>
        ))}
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {step === 'select-type' && (
          <View>
            <Text style={s.secTitle}>What do you want to import?</Text>
            <Text style={s.secSub}>Select the type of data to import from a file</Text>
            {DATA_TYPES.map((dt) => {
              const Icon = dt.icon;
              return (
                <Pressable
                  key={dt.id}
                  style={[s.typeCard, selectedType === dt.id && s.typeCardActive]}
                  onPress={() => { setSelectedType(dt.id); setStep('upload-file'); }}
                >
                  <View style={[s.tIconBox, { backgroundColor: dt.bg }]}><Icon size={20} color={dt.iconColor} /></View>
                  <View style={s.tInfo}>
                    <Text style={s.tTitle}>{dt.label}</Text>
                    <Text style={s.tSub}>{dt.desc}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {step === 'upload-file' && selectedDataType && (
          <View>
            <Text style={s.secTitle}>Upload your file</Text>
            <Text style={s.secSub}>Importing: <Text style={{ color: '#059669', fontWeight: '600' }}>{selectedDataType.label}</Text></Text>

            <Pressable style={s.dropZone} onPress={handleFileSelect}>
              <Upload size={32} color="#9ca3af" />
              <Text style={s.dropTitle}>Tap to select a file</Text>
              <Text style={s.dropSub}>CSV or XLSX files supported</Text>
            </Pressable>

            {fileName ? (
              <View style={s.fileCard}>
                <FileSpreadsheet size={20} color="#059669" />
                <View style={{ flex: 1 }}>
                  <Text style={s.fileTitle}>{fileName}</Text>
                  <Text style={s.fileSub}>Sample file · 2.4 KB</Text>
                </View>
                <Check size={20} color="#059669" />
              </View>
            ) : null}

            <View style={s.reqCard}>
              <View style={s.reqHead}>
                <FileText size={16} color="#9ca3af" />
                <Text style={s.reqTitle}>Required Columns</Text>
              </View>
              <View style={s.reqCols}>
                {selectedDataType.fields.map((f) => (
                  <View key={f} style={s.reqColBadge}><Text style={s.reqColTxt}>{f}</Text></View>
                ))}
              </View>
            </View>

            <Pressable
              style={[s.btnPri, !fileName && { opacity: 0.5 }]}
              onPress={() => setStep('map-columns')}
              disabled={!fileName}
            >
              <Text style={s.btnTxtPri}>Continue</Text>
            </Pressable>
          </View>
        )}

        {step === 'map-columns' && selectedDataType && (
          <View>
            <Text style={s.secTitle}>Column Mapping</Text>
            <Text style={s.secSub}>Review how your file columns map to HelloKhata fields</Text>

            <View style={s.mapCard}>
              {selectedDataType.fields.map((field, idx) => (
                <View key={field} style={[s.mapRow, idx < selectedDataType.fields.length - 1 && s.mapBorder]}>
                  <View style={s.mapDot} />
                  <Text style={s.mapLbl}>{field}</Text>
                  <Text style={s.mapArrow}>→</Text>
                  <Text style={s.mapAuto}>{field} (auto)</Text>
                  <Check size={16} color="#10b981" />
                </View>
              ))}
            </View>

            <View style={s.infoCard}>
              <AlertCircle size={16} color="#d97706" style={{ marginTop: 2 }} />
              <Text style={s.infoTxt}>Columns were auto-detected. You can adjust the mapping if needed before importing.</Text>
            </View>

            <View style={s.actRow}>
              <Pressable style={s.btnOut} onPress={() => setStep('upload-file')}><Text style={s.btnTxtOut}>Back</Text></Pressable>
              <Pressable style={s.btnPriFlex} onPress={startImport}><Text style={s.btnTxtPri}>Start Import</Text></Pressable>
            </View>
          </View>
        )}

        {step === 'importing' && (
          <View style={s.importCenter}>
            <Animated.View style={[s.spinnerBox, { transform: [{ rotate: spin }] }]}>
              <View style={s.spinnerTop} />
            </Animated.View>
            <Text style={s.iTitle}>Importing Data...</Text>
            <Text style={s.iSub}>Processing {selectedDataType?.label.toLowerCase()} from {fileName}</Text>
            <View style={s.progBar}><View style={[s.progFill, { width: `${Math.min(uploadProgress, 100)}%` }]} /></View>
            <Text style={s.progTxt}>{Math.min(Math.round(uploadProgress), 100)}% complete</Text>
          </View>
        )}

        {step === 'success' && selectedDataType && (
          <View style={s.successCenter}>
            <View style={s.sIconWrap}><Check size={32} color="#059669" /></View>
            <Text style={s.iTitle}>Import Complete!</Text>
            <Text style={s.iSub}>Successfully imported 24 {selectedDataType.label.toLowerCase()} from your file</Text>

            <View style={s.resCard}>
              <View style={s.resRow}><Text style={s.resLbl}>Imported</Text><Text style={[s.resVal, { color: '#059669' }]}>24 records</Text></View>
              <View style={s.resRow}><Text style={s.resLbl}>Skipped</Text><Text style={[s.resVal, { color: '#d97706' }]}>2 records</Text></View>
              <View style={s.resRow}><Text style={s.resLbl}>Errors</Text><Text style={[s.resVal, { color: '#ef4444' }]}>0</Text></View>
            </View>

            <View style={s.actRow}>
              <Pressable style={s.btnOut} onPress={handleReset}><Text style={s.btnTxtOut}>Import More</Text></Pressable>
              <Pressable style={s.btnPriFlex} onPress={() => router.back()}><Text style={s.btnTxtPri}>Done</Text></Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  stepperWrap: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, alignItems: 'center' },
  stepItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  stepNum: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepNumActive: { backgroundColor: '#10b981' },
  stepNumInactive: { backgroundColor: '#e5e7eb' },
  stepNumTxt: { fontSize: 10, fontWeight: '700' },
  stepLbl: { fontSize: 10, fontWeight: '600', marginLeft: 6 },
  stepLine: { height: 2, flex: 1, marginHorizontal: 8, borderRadius: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  secTitle: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 4 },
  secSub: { fontSize: 12, color: '#6b7280', marginBottom: 16 },
  typeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 2, borderColor: '#f3f4f6', marginBottom: 12 },
  typeCardActive: { borderColor: '#10b981', backgroundColor: '#ecfdf5' },
  tIconBox: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  tInfo: { flex: 1 },
  tTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  tSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  dropZone: { borderWidth: 2, borderColor: '#d1d5db', borderStyle: 'dashed', borderRadius: 16, padding: 32, alignItems: 'center', marginBottom: 16 },
  dropTitle: { fontSize: 14, fontWeight: '600', color: '#374151', marginTop: 12 },
  dropSub: { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  fileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#a7f3d0', borderRadius: 12, padding: 12, gap: 12, marginBottom: 16 },
  fileTitle: { fontSize: 14, fontWeight: '500', color: '#047857' },
  fileSub: { fontSize: 12, color: '#059669', opacity: 0.8 },
  reqCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, marginBottom: 16 },
  reqHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  reqTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  reqCols: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reqColBadge: { backgroundColor: '#f3f4f6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  reqColTxt: { fontSize: 12, fontWeight: '500', color: '#4b5563' },
  btnPri: { height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnTxtPri: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
  mapCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden', marginBottom: 16 },
  mapRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  mapBorder: { borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  mapDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#10b981' },
  mapLbl: { width: 80, fontSize: 14, fontWeight: '500', color: '#111827' },
  mapArrow: { color: '#d1d5db' },
  mapAuto: { flex: 1, fontSize: 14, color: '#6b7280' },
  infoCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#fffbeb', borderWidth: 1, borderColor: '#fde68a', borderRadius: 12, padding: 12, gap: 8, marginBottom: 16 },
  infoTxt: { flex: 1, fontSize: 12, color: '#b45309', lineHeight: 18 },
  actRow: { flexDirection: 'row', gap: 12 },
  btnOut: { flex: 1, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  btnTxtOut: { fontSize: 14, fontWeight: '600', color: '#374151' },
  btnPriFlex: { flex: 1, height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  importCenter: { alignItems: 'center', paddingTop: 60 },
  spinnerBox: { width: 64, height: 64, borderRadius: 32, borderWidth: 4, borderColor: '#d1fae5', borderTopColor: '#10b981', marginBottom: 24 },
  spinnerTop: { position: 'absolute', top: -4, left: 28, width: 8, height: 8, borderRadius: 4, backgroundColor: '#10b981' },
  iTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 8 },
  iSub: { fontSize: 12, color: '#6b7280', marginBottom: 24 },
  progBar: { width: '80%', height: 8, backgroundColor: '#e5e7eb', borderRadius: 4, overflow: 'hidden' },
  progFill: { height: '100%', backgroundColor: '#10b981' },
  progTxt: { fontSize: 12, color: '#9ca3af', marginTop: 8 },
  successCenter: { alignItems: 'center', paddingTop: 40 },
  sIconWrap: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#d1fae5', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  resCard: { width: '100%', backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, marginBottom: 24 },
  resRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  resLbl: { fontSize: 14, color: '#6b7280' },
  resVal: { fontSize: 14, fontWeight: '700' },
});
