import React, { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { formatDate, getGestationalAge, getInitials, getAvatarColor } from '@/lib/helpers';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { User, Edit3, Phone, MapPin, Shield, Baby } from 'lucide-react';

export default function Profile() {
  const { motherId, language } = useApp();
  const [showEdit, setShowEdit] = useState(false);

  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');
  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const children = useQuery(api.children.getChildrenForMother, motherId ? { motherId } : 'skip');

  if (!motherId) return null;
  if (mother === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;
  if (!mother) return <div className="p-4 text-gray-500 text-sm">Profile not found.</div>;

  const week = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
  const initials = getInitials(mother.name);
  const avatarColor = getAvatarColor(mother.name);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1e1b4b]">My Profile</h2>
          <p className="text-xs text-purple-400 italic">Me Ho Nsɛm</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => setShowEdit(true)}>
          <Edit3 className="size-4" />
          Edit
        </Button>
      </div>

      {/* Profile Header */}
      <Card className="bg-gradient-to-br from-purple-600 to-pink-600 border-0 text-white">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className={`size-16 rounded-full ${avatarColor} flex items-center justify-center text-white text-xl font-bold shrink-0`}>
              {initials}
            </div>
            <div>
              <p className="font-bold text-xl">{mother.name}</p>
              <p className="text-white/80 text-sm">{mother.phone}</p>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="size-3.5 text-white/70" />
                <p className="text-white/70 text-xs">{mother.community}, {mother.district}</p>
              </div>
            </div>
          </div>

          {pregnancy && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="bg-white/10 rounded-xl p-2 text-center">
                <p className="font-bold text-lg">{week}</p>
                <p className="text-white/70 text-[10px]">Weeks pregnant</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2 text-center">
                <p className="font-bold text-lg">{pregnancy.gravida}</p>
                <p className="text-white/70 text-[10px]">Gravida</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2 text-center">
                <Badge variant={pregnancy.riskLevel === 'high' ? 'destructive' : 'success'} className="text-[10px]">
                  {pregnancy.riskLevel?.toUpperCase()} RISK
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Personal Information</h3>
          <div className="space-y-3">
            {[
              { icon: User, label: 'Full Name', value: mother.name },
              { icon: Phone, label: 'Phone', value: mother.phone },
              { icon: User, label: 'Age', value: `${mother.age} years` },
              { icon: MapPin, label: 'Region', value: mother.region },
              { icon: MapPin, label: 'District', value: mother.district },
              { icon: MapPin, label: 'Community', value: mother.community },
              { icon: Shield, label: 'NHIS Number', value: mother.nhisNumber || 'Not provided' },
              { icon: User, label: 'Language', value: mother.language === 'twi' ? 'Twi (Akan)' : 'English' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 py-2 border-b border-purple-50 last:border-0">
                <div className="p-2 rounded-xl bg-purple-50 shrink-0">
                  <Icon className="size-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 font-medium">{label}</p>
                  <p className="text-sm font-medium text-[#1e1b4b]">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Emergency Contact</h3>
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold">
              {getInitials(mother.emergencyContact.name)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-[#1e1b4b] text-sm">{mother.emergencyContact.name}</p>
              <p className="text-xs text-gray-400">{mother.emergencyContact.relationship}</p>
              <p className="text-sm font-mono font-bold text-purple-700 mt-0.5">{mother.emergencyContact.phone}</p>
            </div>
            <a href={`tel:${mother.emergencyContact.phone}`}>
              <Button variant="outline" size="icon" className="size-9 border-purple-200">
                <Phone className="size-4 text-purple-600" />
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Children */}
      {children && children.length > 0 && (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Children</h3>
            <div className="space-y-3">
              {children.map(child => (
                <div key={child._id} className="flex items-center gap-3 py-2 border-b border-purple-50 last:border-0">
                  <div className="size-10 rounded-full bg-pink-100 flex items-center justify-center text-2xl">
                    {child.gender === 'male' ? '👦' : '👧'}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e1b4b] text-sm">{child.name}</p>
                    <p className="text-xs text-gray-500">
                      Born {formatDate(child.dateOfBirth)} · {child.gender}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pregnancy info */}
      {pregnancy && (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Pregnancy Details</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'LMP', value: formatDate(pregnancy.lmpDate) },
                { label: 'Due Date (EDD)', value: formatDate(pregnancy.edd) },
                { label: 'Gestational Age', value: `Week ${week}` },
                { label: 'Blood Group', value: pregnancy.bloodGroup || 'Not recorded' },
                { label: 'Risk Level', value: pregnancy.riskLevel?.toUpperCase() || 'LOW' },
                { label: 'Gravida', value: `G${pregnancy.gravida}P${pregnancy.parity}` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-purple-50 rounded-xl p-3">
                  <p className="text-[10px] text-purple-500 font-medium">{label}</p>
                  <p className="text-sm font-bold text-[#1e1b4b] mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {showEdit && <EditProfileDialog mother={mother} onClose={() => setShowEdit(false)} />}
    </div>
  );
}

function EditProfileDialog({ mother, onClose }) {
  const updateMother = useMutation(api.mothers.updateMother);
  const [form, setForm] = useState({
    name: mother.name,
    phone: mother.phone,
    community: mother.community,
    nhisNumber: mother.nhisNumber || '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await updateMother({
        id: mother._id,
        name: form.name,
        phone: form.phone,
        community: form.community,
        nhisNumber: form.nhisNumber || undefined,
      });
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader><DialogTitle>Edit Profile</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div><Label>Full Name</Label><Input className="mt-1" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
          <div><Label>Phone</Label><Input className="mt-1" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></div>
          <div><Label>Community</Label><Input className="mt-1" value={form.community} onChange={e => setForm(f => ({ ...f, community: e.target.value }))} /></div>
          <div><Label>NHIS Number</Label><Input className="mt-1" value={form.nhisNumber} onChange={e => setForm(f => ({ ...f, nhisNumber: e.target.value }))} /></div>
          <Button onClick={handleSubmit} disabled={loading} className="w-full">{loading ? 'Saving...' : 'Save Changes'}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
