import { createClient } from '@supabase/supabase-js';

// These would be your actual Supabase credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Analytics tracking functions
export const trackPageView = async (page: string, userAgent?: string) => {
  try {
    const { error } = await supabase
      .from('page_views')
      .insert([
        {
          page,
          user_agent: userAgent || navigator.userAgent,
          timestamp: new Date().toISOString(),
          viewport_width: window.innerWidth,
          viewport_height: window.innerHeight,
          is_mobile: window.innerWidth < 768
        }
      ]);
    
    if (error) console.error('Analytics tracking error:', error);
  } catch (err) {
    console.error('Failed to track page view:', err);
  }
};

export const trackButtonClick = async (buttonName: string, section: string) => {
  try {
    const { error } = await supabase
      .from('button_clicks')
      .insert([
        {
          button_name: buttonName,
          section,
          timestamp: new Date().toISOString(),
          viewport_width: window.innerWidth,
          is_mobile: window.innerWidth < 768
        }
      ]);
    
    if (error) console.error('Button click tracking error:', error);
  } catch (err) {
    console.error('Failed to track button click:', err);
  }
};

export const trackFormSubmission = async (formType: string, email?: string) => {
  try {
    const { error } = await supabase
      .from('form_submissions')
      .insert([
        {
          form_type: formType,
          email: email || null,
          timestamp: new Date().toISOString(),
          is_mobile: window.innerWidth < 768
        }
      ]);
    
    if (error) console.error('Form submission tracking error:', error);
  } catch (err) {
    console.error('Failed to track form submission:', err);
  }
};