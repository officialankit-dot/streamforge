import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Diamond, TrendingUp, History, Plus, CreditCard, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const TRANSACTIONS = [
  { id: '1', type: 'received', from: 'Gifting: Epic Stream', amount: '+500', date: '2h ago' },
  { id: '2', type: 'spent', from: 'Subscription: ProGamer', amount: '-250', date: '1d ago' },
  { id: '3', type: 'received', from: 'Bonus Reward', amount: '+50', date: '3d ago' },
  { id: '4', type: 'received', from: 'Gifting: Cool Play', amount: '+120', date: '5d ago' },
];

export default function WalletScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backBtn}
        >
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wallet</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Balance Card */}
        <LinearGradient
          colors={['#fb2c36', '#b91c1c']}
          style={styles.balanceCard}
        >
          <View>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <View style={styles.balanceRow}>
              <Diamond color="#fff" size={32} fill="#fff" />
              <Text style={styles.balanceAmount}>1,250</Text>
              <Text style={styles.balanceCurrency}>Tokens</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.convertBtn}>
            <Text style={styles.convertText}>Cash Out</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Action Buttons */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIconBox, { backgroundColor: 'rgba(34, 197, 94, 0.1)' }]}>
              <Plus color="#22c55e" size={24} />
            </View>
            <Text style={styles.actionLabel}>Buy Tokens</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
              <History color="#3b82f6" size={24} />
            </View>
            <Text style={styles.actionLabel}>History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
              <CreditCard color="#a855f7" size={24} />
            </View>
            <Text style={styles.actionLabel}>Payment</Text>
          </TouchableOpacity>
        </View>

        {/* History Section */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <View style={styles.transactionList}>
            {TRANSACTIONS.map((tx) => (
              <View key={tx.id} style={styles.transactionCard}>
                <View style={styles.txIconWrapper}>
                  {tx.type === 'received' ? <TrendingUp color="#22c55e" size={18} /> : <TrendingUp color="#fb2c36" size={18} style={{ transform: [{ rotate: '180deg'}] }} />}
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txFrom}>{tx.from}</Text>
                  <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <Text style={[styles.txAmount, { color: tx.type === 'received' ? '#22c55e' : '#fb2c36' }]}>
                  {tx.amount}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  balanceCard: {
    borderRadius: 32,
    padding: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
  },
  balanceCurrency: {
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 10,
  },
  convertBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },
  convertText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  actionItem: {
    alignItems: 'center',
    gap: 12,
  },
  actionIconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
  },
  historySection: {
    gap: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 4,
  },
  transactionList: {
    gap: 12,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  txIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  txInfo: {
    flex: 1,
  },
  txFrom: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2,
  },
  txDate: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },
  txAmount: {
    fontSize: 16,
    fontWeight: '900',
  },
});
