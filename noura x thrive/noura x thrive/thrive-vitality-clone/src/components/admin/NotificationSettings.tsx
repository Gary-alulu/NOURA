'use client';

import { useState, useEffect } from 'react';
import { Bell, Mail, MessageCircle, Clock, Save, Settings, User, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface NotificationSettings {
  notifySMS: boolean;
  notifyEmail: boolean;
  calendarSync: boolean;
  reminder24h: boolean;
  reminder1w: boolean;
  followUpEmails: boolean;
  smsProvider: 'twilio' | 'other';
  emailProvider: 'gmail' | 'other';
}

export default function NotificationSettings() {
  const [settings, setSettings] = useState<NotificationSettings>({
    notifySMS: false,
    notifyEmail: true,
    calendarSync: true,
    reminder24h: true,
    reminder1w: true,
    followUpEmails: true,
    smsProvider: 'twilio',
    emailProvider: 'gmail'
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/notifications/preferences');
      const result = await response.json();
      
      if (result.success) {
        setSettings(prev => ({
          ...prev,
          ...result.data.admin,
          ...result.data.client
        }));
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (key: keyof NotificationSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    
    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          adminPreferences: {
            notifySMS: settings.notifySMS,
            notifyEmail: settings.notifyEmail,
            calendarSync: settings.calendarSync
          },
          clientPreferences: {
            emailNotifications: settings.notifyEmail,
            smsNotifications: settings.notifySMS,
            reminder24h: settings.reminder24h,
            reminder1w: settings.reminder1w,
            followUpEmails: settings.followUpEmails
          }
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setMessage('Settings saved successfully!');
        setMessageType('success');
      } else {
        setMessage('Failed to save settings');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setMessage('Error saving settings');
      setMessageType('error');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Settings className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Notification Settings</h2>
            <p className="text-sm text-gray-600">Configure how you receive notifications</p>
          </div>
        </div>
        
        {message && (
          <div className={`px-4 py-2 rounded-lg text-sm ${
            messageType === 'success' 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {message}
          </div>
        )}
      </div>

      {/* Admin Notifications */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
      >
        <div className="flex items-center space-x-3 mb-4">
          <User className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Admin Notifications</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <MessageCircle className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">SMS Notifications</div>
                <div className="text-sm text-gray-600">Receive booking alerts via text message</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('notifySMS', !settings.notifySMS)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.notifySMS ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.notifySMS ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">Email Notifications</div>
                <div className="text-sm text-gray-600">Receive booking confirmations via email</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('notifyEmail', !settings.notifyEmail)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.notifyEmail ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.notifyEmail ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-orange-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">Calendar Sync</div>
                <div className="text-sm text-gray-600">Sync bookings with your calendar</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('calendarSync', !settings.calendarSync)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.calendarSync ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.calendarSync ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Client Reminders */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Bell className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Client Reminders</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">24-Hour Reminders</div>
                <div className="text-sm text-gray-600">Send reminders 24 hours before appointments</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('reminder24h', !settings.reminder24h)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.reminder24h ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.reminder24h ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">1-Week Reminders</div>
                <div className="text-sm text-gray-600">Send reminders 1 week before appointments</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('reminder1w', !settings.reminder1w)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.reminder1w ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.reminder1w ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-purple-600 mr-3" />
              <div>
                <div className="font-medium text-gray-900">Follow-up Emails</div>
                <div className="text-sm text-gray-600">Send thank you emails after appointments</div>
              </div>
            </div>
            <button
              onClick={() => handleSettingChange('followUpEmails', !settings.followUpEmails)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.followUpEmails ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.followUpEmails ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-end"
      >
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
        >
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Save Settings</span>
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}