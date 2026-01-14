import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { routes as chatRoutes } from '@monorepo/chat-ui';
import { routes as userRoutes } from '@monorepo/user-ui';
import { routes as contactRoutes } from '@monorepo/contact-ui';
import { routes as socialRoutes } from '@monorepo/social-ui';
import { routerManager } from '@monorepo/common-biz';
import { SplashScreen } from '../screens/SplashScreen';

// Register routes
routerManager.registerRoutes('chat', chatRoutes);
routerManager.registerRoutes('user', userRoutes);
routerManager.registerRoutes('contact', contactRoutes);
routerManager.registerRoutes('social', socialRoutes);

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Create MainTabs component
const MainTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Chat" component={chatRoutes.find(r => r.name === 'ChatList')?.component || (() => null)} />
      <Tab.Screen name="Contact" component={contactRoutes.find(r => r.name === 'ContactList')?.component || (() => null)} />
      <Tab.Screen name="Social" component={socialRoutes.find(r => r.name === 'SocialFeed')?.component || (() => null)} />
      <Tab.Screen name="Me" component={userRoutes.find(r => r.name === 'Login')?.component || (() => null)} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000); // Simulate splash
  }, []);

  if (isLoading) return <SplashScreen />;

  // Aggregate all 'detail' or other stack routes that are NOT in tabs
  const allRoutes = routerManager.getAllRoutes();
  
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        {allRoutes.map((route) => {
           // Exclude tab roots if we want, or just add everything.
           // For simplicity, adding everything allows deep linking to them, 
           // but we usually don't want to nest tabs inside stack if they are already in tabs.
           // Here's a simple strategy: Register everything. Duplicate registration in Stack is fine 
           // provided names don't conflict or we want them pushable.
           return (
             <Stack.Screen 
               key={route.name} 
               name={route.name} 
               component={route.component} 
               options={{ title: route.name }}
             />
           );
        })}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
