'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { companyInfo } from '@/constants/companyInfo';

/**
 * Footer component with company information and links
 */
export function Footer() {
  const router = useRouter();
  const handlePhoneClick = () => {
    window.open('tel:+18314228213');
  };

  const handleLocationClick = () => {
    router.push('/contact');
  };

  return (
    <footer className="glass-effect mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-blue-900 mb-4">{companyInfo.name}</h3>
            <p className="text-blue-800 mb-4">
              Building excellence with integrity and craftsmanship since 1978.
            </p>
            <div className="space-y-2 text-blue-700">
              <div
                className="cursor-pointer hover:text-blue-900 transition-colors"
                onClick={handlePhoneClick}
              >
                📞 +1 (831) 422-8213
              </div>
              <div
                className="cursor-pointer hover:text-blue-900 transition-colors"
                onClick={handleLocationClick}
              >
                📍 {companyInfo.address}
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Business Hours</h3>
            <div className="space-y-2 text-blue-800">
              {companyInfo.hoursOfOperation?.map((hour: string, index: number) => (
                <p key={index} className="text-sm">
                  {hour}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-200 mt-8 pt-6 text-center">
          <p className="text-blue-700 text-sm mb-2">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <div className="text-blue-600 text-xs space-x-4">
            <Link href="/privacy" className="hover:text-blue-800 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-800 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
