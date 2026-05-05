import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Switch, Alert, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Cloud, CloudOff, Download, Upload, Clock, CheckCircle2, AlertCircle, Shield, HardDrive } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type BackupFrequency = 'daily' | 'weekly' | 'monthly';

interface BackupEntry {
  id: string;
  date: string;
  size: string;
  type: 'auto' | 'manual';
  status: 'completed' | 'failed' | 'in_progress';
}

const MOCK_BACKUP_HISTORY: BackupEntry[] = [
  { id: '1', date: '2025-03-04 08:30 AM', size: '2.4 MB', type: 'auto', status: 'completed' },
  { id: '2', date: '2025-03-03 08:30 AM', size: '2.3 MB', type: 'auto', status: 'completed' },
  { id: '3', date: '2025-03-02 02:15 PM', size: '2.5 MB', type: 'manual', status: 'completed' },
  { id: '4', date: '2025-03-01 08:30 AM', size: '2.2 MB', type: 'auto', status: 'failed' },
  { id: '5', date: '2025-02-28 08:30 AM', size: '2.1 MB', type: 'auto', status: 'completed' },
];

export default function DataBackupScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [autoBackup, setAutoBackup] = useState(true);
  const [frequency, setFrequency] = useState<BackupFrequency>('daily');
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [cloudConnected, setCloudConnected] = useState(true);
  const lastBackup = 'Mar 4, 2025 at 8:30 AM';
  const lastBackupSize = '2.4 MB';

  const [progressWidth] = useState(new Animated.Value(0));

  const handleBackupNow = useCallback(() => {
    if (isBackingUp) return;
    setIsBackingUp(true);
    setBackupProgress(0);
    progressWidth.setValue(0);
  }, [isBackingUp, progressWidth]);

  useEffect(() => {
    if (!isBackingUp) return;
    const interval = setInterval(() => {
      setBackupProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBackingUp(false);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [isBackingUp]);

  useEffect(() => {
    Animated.timing(progressWidth, {
      toValue: backupProgress,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [backupProgress, progressWidth]);

  const handleRestore = (entry: BackupEntry) => {
    Alert.alert(
      'Restore Backup?',
      `This will restore your data from the backup on ${entry.date}. All current data will be replaced. This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Restore', 
          style: 'destructive',
          onPress: () => Alert.alert('Success', 'Data restored successfully')
        }
      ]
    );
  };

  const statusIcon = (status: BackupEntry['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={16} color="#10b981" />;
      case 'failed': return <AlertCircle size={16} color="#ef4444" />;
      case 'in_progress': return <Clock size={16} color="#f59e0b" />;
    }
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Data Backup</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={[s.cloudCard, cloudConnected ? s.cloudConnected : s.cloudDisconnected]}>
          <View style={s.cloudRow}>
            {cloudConnected ? <Cloud size={32} color="#059669" /> : <CloudOff size={32} color="#ef4444" />}
            <View style={s.cloudInfo}>
              <Text style={s.cloudTitle}>{cloudConnected ? 'Cloud Storage Connected' : 'Cloud Storage Disconnected'}</Text>
              <Text style={s.cloudSub}>{cloudConnected ? 'Google Drive • 12.8 GB used of 15 GB' : 'Tap to reconnect your cloud storage'}</Text>
            </View>
            <Pressable onPress={() => setCloudConnected(!cloudConnected)}>
              <Text style={s.cloudAction}>{cloudConnected ? 'Manage' : 'Connect'}</Text>
            </Pressable>
          </View>
        </View>

        <View style={s.sectionCard}>
          <View style={s.lastBakRow}>
            <View style={s.shieldBox}><Shield size={20} color="#0284c7" /></View>
            <View style={s.lbInfo}>
              <Text style={s.lbLbl}>Last Backup</Text>
              <Text style={s.lbVal}>{lastBackup}</Text>
              <Text style={s.lbSub}>{lastBackupSize} • Auto</Text>
            </View>
            <CheckCircle2 size={20} color="#10b981" />
          </View>

          <Pressable style={s.bakBtn} onPress={handleBackupNow} disabled={isBackingUp}>
            {isBackingUp ? (
              <View style={s.bakBtnContent}>
                <HardDrive size={16} color="#ffffff" />
                <Text style={s.bakBtnTxt}>Backing up... {backupProgress}%</Text>
              </View>
            ) : (
              <View style={s.bakBtnContent}>
                <Download size={16} color="#ffffff" />
                <Text style={s.bakBtnTxt}>Backup Now</Text>
              </View>
            )}
            {isBackingUp && (
              <Animated.View style={[s.bakProgress, {
                width: progressWidth.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%']
                })
              }]} />
            )}
          </Pressable>
          {!isBackingUp && backupProgress === 100 && (
            <Text style={s.bakSuccess}>✓ Backup completed successfully!</Text>
          )}
        </View>

        <View style={s.sectionCard}>
          <View style={s.autoBakRow}>
            <View style={{ flex: 1 }}>
              <Text style={s.secTitle}>Auto Backup</Text>
              <Text style={s.secSub}>Automatically backup your data</Text>
            </View>
            <Switch value={autoBackup} onValueChange={setAutoBackup} trackColor={{ false: '#d1d5db', true: '#10b981' }} />
          </View>

          {autoBackup && (
            <View style={s.freqWrap}>
              <Text style={s.freqLbl}>Backup Frequency</Text>
              <View style={s.freqRow}>
                {(['daily', 'weekly', 'monthly'] as const).map(opt => (
                  <Pressable
                    key={opt}
                    onPress={() => setFrequency(opt)}
                    style={[s.freqBtn, frequency === opt && s.freqBtnActive]}
                  >
                    <Text style={[s.freqBtnTxt, frequency === opt && s.freqBtnTxtActive]}>
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>

        <View style={s.sectionCard}>
          <View style={s.histHead}>
            <Clock size={16} color="#9ca3af" />
            <Text style={s.histHeadTxt}>Backup History</Text>
          </View>
          <View style={s.histList}>
            {MOCK_BACKUP_HISTORY.map((entry, idx) => (
              <View key={entry.id}>
                <View style={s.histRow}>
                  {statusIcon(entry.status)}
                  <View style={s.histInfo}>
                    <View style={s.hTitleRow}>
                      <Text style={s.hDate}>{entry.date}</Text>
                      <View style={[s.hBadge, entry.type === 'auto' ? { backgroundColor: '#e0f2fe' } : { backgroundColor: '#ede9fe' }]}>
                        <Text style={[s.hBadgeTxt, entry.type === 'auto' ? { color: '#0284c7' } : { color: '#7c3aed' }]}>
                          {entry.type === 'auto' ? 'Auto' : 'Manual'}
                        </Text>
                      </View>
                    </View>
                    <Text style={s.hSize}>{entry.size}</Text>
                  </View>
                  {entry.status === 'completed' && (
                    <Pressable style={s.restoreBtn} onPress={() => handleRestore(entry)}>
                      <Upload size={12} color="#059669" />
                      <Text style={s.restoreTxt}>Restore</Text>
                    </Pressable>
                  )}
                  {entry.status === 'failed' && <Text style={s.failedTxt}>Failed</Text>}
                </View>
                {idx < MOCK_BACKUP_HISTORY.length - 1 && <View style={s.divider} />}
              </View>
            ))}
          </View>
        </View>

        <View style={s.warnCard}>
          <View style={s.warnRow}>
            <AlertCircle size={20} color="#d97706" style={{ marginTop: 2 }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={s.warnTitle}>Restore from Backup</Text>
              <Text style={s.warnSub}>Restoring from a backup will replace all your current data. This action cannot be undone. Make sure you have a recent backup before proceeding.</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  cloudCard: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 12 },
  cloudConnected: { backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' },
  cloudDisconnected: { backgroundColor: '#fef2f2', borderColor: '#fecaca' },
  cloudRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cloudInfo: { flex: 1 },
  cloudTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  cloudSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  cloudAction: { fontSize: 12, fontWeight: '600', color: '#059669' },
  sectionCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12, overflow: 'hidden' },
  lastBakRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  shieldBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  lbInfo: { flex: 1 },
  lbLbl: { fontSize: 12, color: '#6b7280' },
  lbVal: { fontSize: 14, fontWeight: '700', color: '#111827' },
  lbSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  bakBtn: { marginHorizontal: 16, marginBottom: 16, height: 48, backgroundColor: '#059669', borderRadius: 12, overflow: 'hidden' },
  bakBtnContent: { ...StyleSheet.absoluteFillObject, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, zIndex: 1 },
  bakProgress: { position: 'absolute', top: 0, left: 0, bottom: 0, backgroundColor: 'rgba(255,255,255,0.3)', zIndex: 0 },
  bakBtnTxt: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
  bakSuccess: { textAlign: 'center', fontSize: 12, fontWeight: '500', color: '#10b981', marginBottom: 16, marginTop: -8 },
  autoBakRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  secTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  secSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  freqWrap: { paddingHorizontal: 16, paddingBottom: 16 },
  freqLbl: { fontSize: 12, fontWeight: '500', color: '#6b7280', marginBottom: 8 },
  freqRow: { flexDirection: 'row', gap: 8 },
  freqBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8, backgroundColor: '#f3f4f6' },
  freqBtnActive: { backgroundColor: '#059669' },
  freqBtnTxt: { fontSize: 12, fontWeight: '600', color: '#4b5563' },
  freqBtnTxtActive: { color: '#ffffff' },
  histHead: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  histHeadTxt: { fontSize: 14, fontWeight: '600', color: '#111827' },
  histList: {},
  histRow: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  histInfo: { flex: 1 },
  hTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hDate: { fontSize: 14, fontWeight: '500', color: '#111827' },
  hBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  hBadgeTxt: { fontSize: 10, fontWeight: '600' },
  hSize: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  restoreBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  restoreTxt: { fontSize: 12, fontWeight: '500', color: '#059669' },
  failedTxt: { fontSize: 12, fontWeight: '500', color: '#ef4444' },
  divider: { height: 1, backgroundColor: '#f9fafb' },
  warnCard: { backgroundColor: '#fffbeb', borderRadius: 16, borderWidth: 1, borderColor: '#fef3c7', padding: 16, marginBottom: 12 },
  warnRow: { flexDirection: 'row', alignItems: 'flex-start' },
  warnTitle: { fontSize: 14, fontWeight: '600', color: '#92400e' },
  warnSub: { fontSize: 12, color: '#b45309', marginTop: 4, lineHeight: 18 },
});
