export const mockProducts = [
  { id: 1, name: '腾光会限定手机壳', sku: 'TG-P01', price: 39, stock: 128, sales: 1204, status: 'on', category: '周边', createAt: '2026-03-02' },
  { id: 2, name: '小太阳保温杯', sku: 'TG-P02', price: 69, stock: 86, sales: 962, status: 'on', category: '周边', createAt: '2026-03-15' },
  { id: 3, name: '人间小太阳抱枕', sku: 'TG-P03', price: 89, stock: 54, sales: 718, status: 'on', category: '家居', createAt: '2026-04-01' },
  { id: 4, name: '应援荧光棒·豪华版', sku: 'TG-P04', price: 129, stock: 12, sales: 1550, status: 'on', category: '应援', createAt: '2026-04-12' },
  { id: 5, name: '腾丽手账本套装', sku: 'TG-P05', price: 49, stock: 210, sales: 833, status: 'off', category: '文具', createAt: '2026-04-20' },
  { id: 6, name: '全包手账贴纸包', sku: 'TG-P06', price: 19, stock: 640, sales: 2106, status: 'on', category: '文具', createAt: '2026-05-06' },
  { id: 7, name: '团魂卫衣·S码', sku: 'TG-P07', price: 199, stock: 38, sales: 421, status: 'on', category: '服饰', createAt: '2026-05-18' },
  { id: 8, name: '团魂卫衣·M码', sku: 'TG-P08', price: 199, stock: 41, sales: 387, status: 'on', category: '服饰', createAt: '2026-05-18' },
  { id: 9, name: '腾丽定制钥匙扣', sku: 'TG-P09', price: 29, stock: 320, sales: 1755, status: 'off', category: '周边', createAt: '2026-06-02' },
  { id: 10, name: '「发光吧腾丽」帆布袋', sku: 'TG-P10', price: 59, stock: 76, sales: 689, status: 'on', category: '家居', createAt: '2026-06-15' },
  { id: 11, name: '应援手幅·官方款', sku: 'TG-P11', price: 15, stock: 900, sales: 3021, status: 'on', category: '应援', createAt: '2026-07-01' },
  { id: 12, name: 'VIP 会员卡套', sku: 'TG-P12', price: 45, stock: 0, sales: 512, status: 'off', category: '周边', createAt: '2026-07-20' },
]

export const mockOrders = [
  { id: 'SO20260701001', user: '小太阳', items: 2, amount: 128, status: 'paid', time: '2026-07-01 09:12' },
  { id: 'SO20260701002', user: '快乐加一', items: 1, amount: 39, status: 'shipped', time: '2026-07-01 10:45' },
  { id: 'SO20260701003', user: '奶茶三分糖', items: 3, amount: 237, status: 'pending', time: '2026-07-01 14:20' },
  { id: 'SO20260702001', user: '腾丽放心飞', items: 1, amount: 129, status: 'paid', time: '2026-07-02 08:33' },
  { id: 'SO20260702002', user: '铁杆粉001', items: 2, amount: 98, status: 'done', time: '2026-07-02 11:02' },
  { id: 'SO20260703001', user: '人间小太阳', items: 4, amount: 412, status: 'shipped', time: '2026-07-03 15:41' },
  { id: 'SO20260703002', user: '甜甜的腾丽', items: 1, amount: 19, status: 'pending', time: '2026-07-03 18:57' },
  { id: 'SO20260704001', user: '此生不悔饭腾丽', items: 2, amount: 158, status: 'paid', time: '2026-07-04 09:08' },
  { id: 'SO20260704002', user: '微光汇聚', items: 5, amount: 546, status: 'done', time: '2026-07-04 13:26' },
  { id: 'SO20260705001', user: '爱笑的眼睛', items: 1, amount: 199, status: 'shipped', time: '2026-07-05 10:14' },
  { id: 'SO20260705002', user: '追光少年', items: 3, amount: 265, status: 'paid', time: '2026-07-05 16:49' },
  { id: 'SO20260706001', user: '春日限定', items: 2, amount: 84, status: 'pending', time: '2026-07-06 07:55' },
  { id: 'SO20260706002', user: '熬夜冠军', items: 1, amount: 129, status: 'done', time: '2026-07-06 21:33' },
  { id: 'SO20260707001', user: '上进的打工人', items: 4, amount: 460, status: 'shipped', time: '2026-07-07 12:18' },
  { id: 'SO20260707002', user: '元气满满', items: 2, amount: 148, status: 'paid', time: '2026-07-07 17:40' },
]

export const mockTrend = [
  { label: '周一', value: 320 },
  { label: '周二', value: 402 },
  { label: '周三', value: 280 },
  { label: '周四', value: 560 },
  { label: '周五', value: 610 },
  { label: '周六', value: 850 },
  { label: '周日', value: 726 },
]

export const mockCategory = [
  { label: '周边', value: 2140 },
  { label: '应援', value: 1650 },
  { label: '文具', value: 1230 },
  { label: '服饰', value: 870 },
  { label: '家居', value: 655 },
]

export const ORDER_STATUS = {
  pending: { text: '待付款', tag: 'warning' },
  paid: { text: '已付款', tag: 'primary' },
  shipped: { text: '已发货', tag: 'success' },
  done: { text: '已完成', tag: 'info' },
}

export function mockApi(data, delay = 400) {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), delay))
}