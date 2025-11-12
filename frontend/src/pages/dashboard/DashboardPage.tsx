import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Award,
  Users,
  Activity
} from 'lucide-react';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { useAuthStore } from '@/lib/store/authStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const stats = [
    {
      title: 'إجمالي الطلبات',
      value: '156',
      change: '+12.5%',
      trend: 'up',
      icon: FileText,
      color: 'blue',
    },
    {
      title: 'قيد التنفيذ',
      value: '23',
      change: '+8.2%',
      trend: 'up',
      icon: Clock,
      color: 'yellow',
    },
    {
      title: 'مكتملة',
      value: '98',
      change: '+15.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'green',
    },
    {
      title: 'عاجلة',
      value: '5',
      change: '-3.1%',
      trend: 'down',
      icon: AlertCircle,
      color: 'red',
    },
  ];

  const recentRequests = [
    { id: 1, title: 'إصلاح مشكلة في الشبكة', status: 'قيد التنفيذ', priority: 'عالية', time: 'منذ ساعتين' },
    { id: 2, title: 'تحديث برنامج الحماية', status: 'جديد', priority: 'متوسطة', time: 'منذ 3 ساعات' },
    { id: 3, title: 'إضافة مستخدم جديد', status: 'مكتمل', priority: 'منخفضة', time: 'منذ 5 ساعات' },
  ];

  const statusColors: Record<string, string> = {
    'قيد التنفيذ': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
    'جديد': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    'مكتمل': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
  };

  const priorityColors: Record<string, string> = {
    'عالية': 'text-red-600 dark:text-red-400',
    'متوسطة': 'text-yellow-600 dark:text-yellow-400',
    'منخفضة': 'text-green-600 dark:text-green-400',
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              مرحباً، {user?.firstName} {user?.lastName} 👋
            </h1>
            <p className="text-primary-100 text-lg">
              لديك 5 طلبات جديدة تحتاج إلى انتباهك اليوم
            </p>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold">{user?.level || 1}</div>
              <div className="text-primary-100 text-sm">المستوى</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{user?.points || 0}</div>
              <div className="text-primary-100 text-sm">النقاط</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{user?.badges?.length || 0}</div>
              <div className="text-primary-100 text-sm">الأوسمة</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-500',
            yellow: 'bg-yellow-500',
            green: 'bg-green-500',
            red: 'bg-red-500',
          }[stat.color];

          return (
            <Card key={stat.title} hover padding="md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      هذا الشهر
                    </span>
                  </div>
                </div>
                <div className={`w-14 h-14 ${colorClasses} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Requests */}
        <Card className="lg:col-span-2" padding="none">
          <CardHeader className="p-6 pb-4">
            <CardTitle className="text-xl">الطلبات الأخيرة</CardTitle>
            <CardDescription>آخر التحديثات على الطلبات</CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="space-y-4">
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                      {request.title}
                    </h4>
                    <div className="flex items-center gap-3 text-sm">
                      <span className={`font-medium ${priorityColors[request.priority]}`}>
                        {request.priority}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {request.time}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[request.status]}`}>
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-2 text-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm">
              عرض جميع الطلبات ←
            </button>
          </CardContent>
        </Card>

        {/* Activity & Team */}
        <div className="space-y-6">
          {/* Activity */}
          <Card padding="md">
            <CardHeader className="mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <CardTitle className="text-lg">النشاط الأخير</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">
                      تم إغلاق الطلب #156
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">منذ 10 دقائق</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">
                      طلب جديد من أحمد
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">منذ 25 دقيقة</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white font-medium">
                      تحديث على الطلب #154
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">منذ ساعة</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Performance */}
          <Card padding="md">
            <CardHeader className="mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                <CardTitle className="text-lg">أداء الفريق</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      معدل الإنجاز
                    </span>
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      92%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      الوقت المستهلك
                    </span>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                      78%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      رضا العملاء
                    </span>
                    <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                      95%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
