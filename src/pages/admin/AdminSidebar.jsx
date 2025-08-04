// import React from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Button } from '../../components/ui/button';
// import { 
//   BarChart3,
//   Package,
//   FileText,
//   TrendingUp,
//   CreditCard,
//   Users,
//   Shield,
//   Settings
// } from 'lucide-react';

// const AdminSidebar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const sidebarItems = [
//     {
//       title: 'Dashboard',
//       icon: <BarChart3 className="h-5 w-5 mr-3" />,
//       route: '/admin-Dashboard'
//     },
//     {
//       title: 'Listings',
//       icon: <Package className="h-5 w-5 mr-3" />,
//       route: '/admin/listings'
//     },
//     {
//       title: 'Reports',
//       icon: <FileText className="h-5 w-5 mr-3" />,
//       route: '/admin/reports'
//     },
//     {
//       title: 'Analytics',
//       icon: <TrendingUp className="h-5 w-5 mr-3" />,
//       route: '/admin/analytics'
//     },
//     {
//       title: 'Transactions',
//       icon: <CreditCard className="h-5 w-5 mr-3" />,
//       route: '/admin/transactions'
//     },
//     {
//       title: 'User Details',
//       icon: <Users className="h-5 w-5 mr-3" />,
//       route: '/admin/user-details/:userId'
//     },
//   ];

//   const accountItems = [
//     {
//       title: 'Settings',
//       icon: <Settings className="h-5 w-5 mr-3" />,
//       route: '/admin/settings'
//     }
//   ];

//   const handleNavigation = (route) => {
//     navigate(route);
//   };

//   const isActiveRoute = (route) => {
//     return location.pathname === route;
//   };

//   return (
//     <aside className="w-64 bg-white shadow-md flex flex-col">
//       {/* Logo Section */}
//       <div className="p-4 border-b border-gray-200">
//         <div className="flex items-center">
//           <span className="text-blue-600 font-bold text-xl">ZeeroStock</span>
//           <span className="ml-2 text-gray-700 text-sm">Admin</span>
//         </div>
//       </div>

//       {/* Navigation Section */}
//       <nav className="flex-grow p-4 overflow-y-auto">
//         {/* Main Navigation */}
//         <div className="mb-6">
//           <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-2">Main Menu</h3>
//           <ul className="space-y-1">
//             {sidebarItems.map((item, index) => (
//               <li key={index}>
//                 <button
//                   onClick={() => handleNavigation(item.route)}
//                   className={`w-full flex items-center p-3 rounded-lg text-left transition-colors duration-200 ${
//                     isActiveRoute(item.route)
//                       ? 'bg-blue-50 text-blue-700 font-semibold border-r-4 border-blue-600' 
//                       : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
//                   }`}
//                 >
//                   {item.icon}
//                   {item.title}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Account Section */}
//         <div className="border-t border-gray-200 pt-4">
//           <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-2">Account</h3>
//           <ul className="space-y-1">
//             {accountItems.map((item, index) => (
//               <li key={index}>
//                 <button
//                   onClick={() => handleNavigation(item.route)}
//                   className={`w-full flex items-center p-3 rounded-lg text-left transition-colors duration-200 ${
//                     isActiveRoute(item.route)
//                       ? 'bg-blue-50 text-blue-700 font-semibold border-r-4 border-blue-600' 
//                       : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
//                   }`}
//                 >
//                   {item.icon}
//                   {item.title}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </nav>

//       {/* User Profile Section at Bottom */}
//       <div className="p-4 border-t border-gray-200">
//         <div className="flex items-center space-x-3">
//           <img 
//             src="https://placehold.co/40x40/AEC6CF/FFFFFF?text=JA" 
//             alt="John Admin" 
//             className="h-10 w-10 rounded-full"
//           />
//           <div className="flex-1 min-w-0">
//             <p className="text-sm font-medium text-gray-900 truncate">John Admin</p>
//             <p className="text-xs text-gray-500 truncate">Super Admin</p>
//           </div>
//           <Button 
//             variant="ghost" 
//             size="icon" 
//             className="h-8 w-8"
//             onClick={() => handleNavigation('/admin/settings')}
//           >
//             <Settings className="h-4 w-4 text-gray-500" />
//           </Button>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default AdminSidebar;

// import React from 'react';
// import { 
//   BarChart3,
//   Package,
//   FileText,
//   TrendingUp,
//   CreditCard,
//   Users,
//   Shield,
//   Settings
// } from 'lucide-react';

// const AdminSidebar = () => {
//   // Mock functions for the artifact - replace with actual router functions
//   const navigate = (route) => {
//     console.log('Navigate to:', route);
//   };
  
//   const location = { pathname: '/admin-Dashboard' }; // Mock current location

//   const sidebarItems = [
//     {
//       title: 'Dashboard',
//       icon: <BarChart3 className="h-5 w-5 mr-3" />,
//       route: '/admin-Dashboard'
//     },
//     {
//       title: 'Listings',
//       icon: <Package className="h-5 w-5 mr-3" />,
//       route: '/admin/listings'
//     },
//     {
//       title: 'Reports',
//       icon: <FileText className="h-5 w-5 mr-3" />,
//       route: '/admin/reports'
//     },
//     {
//       title: 'Analytics',
//       icon: <TrendingUp className="h-5 w-5 mr-3" />,
//       route: '/admin/analytics'
//     },
//     {
//       title: 'Transactions',
//       icon: <CreditCard className="h-5 w-5 mr-3" />,
//       route: '/admin/transactions'
//     },
//     {
//       title: 'User Details',
//       icon: <Users className="h-5 w-5 mr-3" />,
//       route: '/admin/user-details/:userId'
//     },
//   ];

//   const accountItems = [
//     {
//       title: 'Settings',
//       icon: <Settings className="h-5 w-5 mr-3" />,
//       route: '/admin/settings'
//     }
//   ];

//   const handleNavigation = (route) => {
//     navigate(route);
//   };

//   const isActiveRoute = (route) => {
//     return location.pathname === route;
//   };

//   const CustomButton = ({ children, variant = 'default', size = 'default', className = '', onClick, ...props }) => {
//     const baseClasses = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

//     const variants = {
//       default: 'bg-primary text-primary-foreground hover:bg-primary/90',
//       ghost: 'hover:bg-slate-700 hover:text-white',
//       outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
//       link: 'text-primary underline-offset-4 hover:underline'
//     };

//     const sizes = {
//       default: 'h-10 px-4 py-2',
//       sm: 'h-9 rounded-md px-3',
//       icon: 'h-10 w-10'
//     };

//     return (
//       <button
//         className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
//         onClick={onClick}
//         {...props}
//       >
//         {children}
//       </button>
//     );
//   };

//   return (
//     <aside className="w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-lg flex flex-col h-full">
//       {/* Logo Section */}
//       <div className="p-6 border-b border-slate-700">
//         <div className="flex items-center">
//           <div className="flex items-center">
//             <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center mr-3">
//               <span className="text-white font-bold text-sm">Z</span>
//             </div>
//             <div>
//               <span className="text-white font-bold text-xl">ZeeroStock</span>
//               <div className="text-emerald-400 text-sm font-medium">Admin Dashboard</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Section */}
//       <nav className="flex-grow p-4 overflow-y-auto">
//         {/* Main Navigation */}
//         <div className="mb-8">
//           <h3 className="text-xs uppercase text-slate-400 font-semibold mb-4 px-2 tracking-wider">Main Menu</h3>
//           <ul className="space-y-2">
//             {sidebarItems.map((item, index) => (
//               <li key={index}>
//                 <button
//                   onClick={() => handleNavigation(item.route)}
//                   className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 group ${
//                     isActiveRoute(item.route)
//                       ? 'bg-emerald-900/50 text-emerald-400 border-l-4 border-emerald-400 font-semibold shadow-lg shadow-emerald-500/20' 
//                       : 'text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-l-4 hover:border-slate-600'
//                   }`}
//                 >
//                   <div className={`${isActiveRoute(item.route) ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'} transition-colors`}>
//                     {item.icon}
//                   </div>
//                   <span className="font-medium">{item.title}</span>
//                   {isActiveRoute(item.route) && (
//                     <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full"></div>
//                   )}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Account Section */}
//         <div className="border-t border-slate-700 pt-6">
//           <h3 className="text-xs uppercase text-slate-400 font-semibold mb-4 px-2 tracking-wider">Account</h3>
//           <ul className="space-y-2">
//             {accountItems.map((item, index) => (
//               <li key={index}>
//                 <button
//                   onClick={() => handleNavigation(item.route)}
//                   className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 group ${
//                     isActiveRoute(item.route)
//                       ? 'bg-emerald-900/50 text-emerald-400 border-l-4 border-emerald-400 font-semibold shadow-lg shadow-emerald-500/20' 
//                       : 'text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-l-4 hover:border-slate-600'
//                   }`}
//                 >
//                   <div className={`${isActiveRoute(item.route) ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'} transition-colors`}>
//                     {item.icon}
//                   </div>
//                   <span className="font-medium">{item.title}</span>
//                   {isActiveRoute(item.route) && (
//                     <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full"></div>
//                   )}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </nav>

//       {/* User Profile Section at Bottom */}
//       <div className="p-4 border-t border-slate-700 bg-slate-700/30">
//         <div className="flex items-center space-x-3">
//           <div className="relative">
//             <img 
//               src="https://placehold.co/40x40/10B981/FFFFFF?text=JA" 
//               alt="John Admin" 
//               className="h-10 w-10 rounded-full border-2 border-emerald-500/50"
//             />
//             <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-800 flex items-center justify-center">
//               <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
//             </div>
//           </div>
//           <div className="flex-1 min-w-0">
//             <p className="text-sm font-semibold text-white truncate">John Admin</p>
//             <div className="flex items-center">
//               <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
//               <p className="text-xs text-emerald-400 truncate font-medium">Super Admin</p>
//             </div>
//           </div>
//           <CustomButton 
//             variant="ghost" 
//             size="icon" 
//             className="h-8 w-8 text-slate-400 hover:text-emerald-400 hover:bg-emerald-900/30 transition-all duration-200"
//             onClick={() => handleNavigation('/admin/settings')}
//           >
//             <Settings className="h-4 w-4" />
//           </CustomButton>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default AdminSidebar;

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { 
  BarChart3,
  Package,
  FileText,
  TrendingUp,
  CreditCard,
  Users,
  Shield,
  Settings
} from 'lucide-react';

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    {
      title: 'Dashboard',
      icon: <BarChart3 className="h-5 w-5 mr-3" />,
      route: '/admin-Dashboard'
    },
    {
      title: 'Listings',
      icon: <Package className="h-5 w-5 mr-3" />,
      route: '/admin/listings'
    },
    {
      title: 'Reports',
      icon: <FileText className="h-5 w-5 mr-3" />,
      route: '/admin/reports'
    },
    {
      title: 'Analytics',
      icon: <TrendingUp className="h-5 w-5 mr-3" />,
      route: '/admin/analytics'
    },
    {
      title: 'Transactions',
      icon: <CreditCard className="h-5 w-5 mr-3" />,
      route: '/admin/transactions'
    },
    // {
    //   title: 'User Details',
    //   icon: <Users className="h-5 w-5 mr-3" />,
    //   route: '/admin/user-details/:userId'
    // },
  ];

  const accountItems = [
    {
      title: 'Settings',
      icon: <Settings className="h-5 w-5 mr-3" />,
      route: '/admin/settings'
    }
  ];

  const handleNavigation = (route) => {
    navigate(route);
  };

  const isActiveRoute = (route) => {
    return location.pathname === route;
  };

  const CustomButton = ({ children, variant = 'default', size = 'default', className = '', onClick, ...props }) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      ghost: 'hover:bg-slate-700 hover:text-white',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      link: 'text-primary underline-offset-4 hover:underline'
    };

    const sizes = {
      default: 'h-10 px-4 py-2',
      sm: 'h-9 rounded-md px-3',
      icon: 'h-10 w-10'
    };

    return (
      <button
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

  return (
    <aside className="w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-lg flex flex-col h-full">
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">Z</span>
            </div>
            <div>
              <span className="text-white font-bold text-xl">ZeeroStock</span>
              <div className="text-emerald-400 text-sm font-medium">Admin Dashboard</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="flex-grow p-4 overflow-y-auto">
        {/* Main Navigation */}
        <div className="mb-8">
          <h3 className="text-xs uppercase text-slate-400 font-semibold mb-4 px-2 tracking-wider">Main Menu</h3>
          <ul className="space-y-2">
            {sidebarItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavigation(item.route)}
                  className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 group ${
                    isActiveRoute(item.route)
                      ? 'bg-emerald-900/50 text-emerald-400 border-l-4 border-emerald-400 font-semibold shadow-lg shadow-emerald-500/20' 
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-l-4 hover:border-slate-600'
                  }`}
                >
                  <div className={`${isActiveRoute(item.route) ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'} transition-colors`}>
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.title}</span>
                  {isActiveRoute(item.route) && (
                    <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full"></div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Account Section */}
        <div className="border-t border-slate-700 pt-6">
          <h3 className="text-xs uppercase text-slate-400 font-semibold mb-4 px-2 tracking-wider">Account</h3>
          <ul className="space-y-2">
            {accountItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavigation(item.route)}
                  className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 group ${
                    isActiveRoute(item.route)
                      ? 'bg-emerald-900/50 text-emerald-400 border-l-4 border-emerald-400 font-semibold shadow-lg shadow-emerald-500/20' 
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-l-4 hover:border-slate-600'
                  }`}
                >
                  <div className={`${isActiveRoute(item.route) ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'} transition-colors`}>
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.title}</span>
                  {isActiveRoute(item.route) && (
                    <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full"></div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* User Profile Section at Bottom */}
      <div className="p-4 border-t border-slate-700 bg-slate-700/30">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img 
              src="https://placehold.co/40x40/10B981/FFFFFF?text=JA" 
              alt="John Admin" 
              className="h-10 w-10 rounded-full border-2 border-emerald-500/50"
            />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-800 flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">John Admin</p>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
              <p className="text-xs text-emerald-400 truncate font-medium">Super Admin</p>
            </div>
          </div>
          <CustomButton 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-slate-400 hover:text-emerald-400 hover:bg-emerald-900/30 transition-all duration-200"
            onClick={() => handleNavigation('/admin/settings')}
          >
            <Settings className="h-4 w-4" />
          </CustomButton>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;