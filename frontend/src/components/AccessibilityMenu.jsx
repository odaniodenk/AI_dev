import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Accessibility, 
  Eye, 
  Type, 
  Pause, 
  Volume2, 
  X,
  Settings,
  RotateCcw
} from 'lucide-react';
import { useAccessibility } from './AccessibilityProvider';

const AccessibilityMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { settings, toggleSetting, resetSettings, announceToScreenReader } = useAccessibility();

  const handleToggle = (setting, label) => {
    toggleSetting(setting);
    const newStatus = !settings[setting] ? 'diaktifkan' : 'dinonaktifkan';
    announceToScreenReader(`${label} ${newStatus}`);
  };

  const handleReset = () => {
    resetSettings();
    announceToScreenReader('Semua pengaturan aksesibilitas telah direset');
  };

  return (
    <>
      {/* Accessibility Menu Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full w-12 h-12 bg-blue-600 hover:bg-blue-700 shadow-lg"
          aria-label={isOpen ? "Tutup menu aksesibilitas" : "Buka menu aksesibilitas"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Accessibility className="h-6 w-6" aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Accessibility Menu Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          {/* Menu Panel */}
          <Card className="fixed bottom-20 right-4 w-80 z-50 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  <CardTitle className="text-lg">Pengaturan Aksesibilitas</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup menu"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* High Contrast */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Eye className="h-5 w-5 text-gray-600" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Kontras Tinggi</p>
                    <p className="text-sm text-gray-600">Meningkatkan kontras warna</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {settings.highContrast && (
                    <Badge variant="secondary" className="text-xs">ON</Badge>
                  )}
                  <Button
                    variant={settings.highContrast ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggle('highContrast', 'Kontras tinggi')}
                    aria-label={`${settings.highContrast ? 'Nonaktifkan' : 'Aktifkan'} kontras tinggi`}
                    aria-pressed={settings.highContrast}
                  >
                    {settings.highContrast ? 'ON' : 'OFF'}
                  </Button>
                </div>
              </div>

              {/* Large Text */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Type className="h-5 w-5 text-gray-600" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Teks Besar</p>
                    <p className="text-sm text-gray-600">Memperbesar ukuran teks</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {settings.largeText && (
                    <Badge variant="secondary" className="text-xs">ON</Badge>
                  )}
                  <Button
                    variant={settings.largeText ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggle('largeText', 'Teks besar')}
                    aria-label={`${settings.largeText ? 'Nonaktifkan' : 'Aktifkan'} teks besar`}
                    aria-pressed={settings.largeText}
                  >
                    {settings.largeText ? 'ON' : 'OFF'}
                  </Button>
                </div>
              </div>

              {/* Reduced Motion */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Pause className="h-5 w-5 text-gray-600" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Kurangi Gerakan</p>
                    <p className="text-sm text-gray-600">Mengurangi animasi dan transisi</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {settings.reducedMotion && (
                    <Badge variant="secondary" className="text-xs">ON</Badge>
                  )}
                  <Button
                    variant={settings.reducedMotion ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggle('reducedMotion', 'Kurangi gerakan')}
                    aria-label={`${settings.reducedMotion ? 'Nonaktifkan' : 'Aktifkan'} kurangi gerakan`}
                    aria-pressed={settings.reducedMotion}
                  >
                    {settings.reducedMotion ? 'ON' : 'OFF'}
                  </Button>
                </div>
              </div>

              {/* Screen Reader Mode */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Volume2 className="h-5 w-5 text-gray-600" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Mode Screen Reader</p>
                    <p className="text-sm text-gray-600">Optimasi untuk pembaca layar</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {settings.screenReader && (
                    <Badge variant="secondary" className="text-xs">ON</Badge>
                  )}
                  <Button
                    variant={settings.screenReader ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggle('screenReader', 'Mode screen reader')}
                    aria-label={`${settings.screenReader ? 'Nonaktifkan' : 'Aktifkan'} mode screen reader`}
                    aria-pressed={settings.screenReader}
                  >
                    {settings.screenReader ? 'ON' : 'OFF'}
                  </Button>
                </div>
              </div>

              {/* Reset Button */}
              <div className="pt-4 border-t">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleReset}
                  aria-label="Reset semua pengaturan aksesibilitas"
                >
                  <RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />
                  Reset Semua
                </Button>
              </div>

              {/* Keyboard Shortcuts Info */}
              <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
                <p className="font-medium mb-1">Pintasan Keyboard:</p>
                <p>• Alt + A: Buka menu aksesibilitas</p>
                <p>• Tab: Navigasi antar elemen</p>
                <p>• Enter/Space: Aktivasi tombol</p>
                <p>• Esc: Tutup dialog/menu</p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </>
  );
};

export default AccessibilityMenu;