/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // BEAR Brand Colors (extracted from bearforyouth.org)
        bear: {
          // Primary brand colors
          primary: '#1a1a1a', // Deep charcoal (main text/headers)
          secondary: '#4a4a4a', // Medium gray (body text)
          accent: '#f59e0b', // Warm amber (CTAs, highlights)

          // Supporting colors
          cream: '#fef3c7', // Light warm background
          sage: '#86efac', // Soft green (success, growth)
          sky: '#7dd3fc', // Light blue (trust, calm)
          coral: '#fb923c', // Warm coral (energy, creativity)
          lavender: '#c4b5fd', // Soft purple (aspiration)

          // Semantic colors
          success: '#22c55e', // Green
          warning: '#f59e0b', // Amber
          error: '#ef4444', // Red
          info: '#3b82f6', // Blue
        },

        // Class Type Colors (updated to match BEAR aesthetic)
        classType: {
          shooting: '#3b82f6', // Blue - focus, precision
          archery: '#22c55e', // Green - growth, balance
          sports: '#f59e0b', // Amber - energy, movement
          music: '#a855f7', // Purple - creativity
          visual: '#ec4899', // Pink - artistic expression
          dance: '#f97316', // Orange - rhythm, movement
          media: '#06b6d4', // Cyan - digital, modern
          wellness: '#10b981', // Emerald - health, balance
          tutoring: '#6366f1', // Indigo - learning, knowledge
          animation: '#8b5cf6', // Violet - imagination
          drama: '#ef4444', // Red - passion, performance
          stem: '#0891b2', // Teal - innovation, logic
          fashion: '#db2777', // Rose - style, design
          cooking: '#f97316', // Orange - warmth, nourishment
          other: '#64748b', // Slate - neutral
        },

        // Status Colors
        status: {
          scheduled: '#3b82f6', // Blue
          completed: '#22c55e', // Green
          cancelled: '#ef4444', // Red
          pending: '#f59e0b', // Amber
        },

        // Neutral palette
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },

      fontFamily: {
        // Add custom fonts if needed
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        // Responsive typography scale
        xs: '0.75rem', // 12px
        sm: '0.875rem', // 14px
        base: '1rem', // 16px
        lg: '1.125rem', // 18px
        xl: '1.25rem', // 20px
        '2xl': '1.5rem', // 24px
        '3xl': '1.875rem', // 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem', // 48px
      },

      spacing: {
        // Custom spacing scale
        18: '4.5rem',
        88: '22rem',
        128: '32rem',
      },

      borderRadius: {
        // Rounded corners
        none: '0',
        sm: '0.25rem', // 4px
        DEFAULT: '0.5rem', // 8px
        md: '0.75rem', // 12px
        lg: '1rem', // 16px
        xl: '1.5rem', // 24px
        '2xl': '2rem', // 32px
        full: '9999px',
      },

      boxShadow: {
        // Elevation shadows
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT:
          '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        elevated: '0 4px 12px rgba(0, 0, 0, 0.12)',
      },

      animation: {
        // Custom animations
        'fade-in': 'fadeIn 0.3s ease-in',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
