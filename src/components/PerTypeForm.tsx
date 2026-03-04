"use client";

import { useState } from 'react';
import toast from 'react-hot-toast';

interface SoftwareReq {
  name: string;
  link: string;
}

interface Props {
  type: string;
  onCreated?: () => void;
}

export default function PerTypeForm({ type, onCreated }: Props) {
  const [title, setTitle] = useState('');
  const [fileData, setFileData] = useState('');
  const [registrationLink, setRegistrationLink] = useState('');
  const [softwareReqs, setSoftwareReqs] = useState<SoftwareReq[]>([{ name: '', link: '' }]);
  const [loading, setLoading] = useState(false);
  const [moduleId, setModuleId] = useState<number | null>(null);
  const [moduleSaved, setModuleSaved] = useState(false);
  const [softwareSaved, setSoftwareSaved] = useState(false);
  const [formatSaved, setFormatSaved] = useState(false);
  const [registrationSaved, setRegistrationSaved] = useState(false);
  const [fileLoading, setFileLoading] = useState(false);
  const [formatLoading, setFormatLoading] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setFileData(result);
      setFileLoading(false);
    };
    reader.readAsDataURL(f);
  };



  const submitModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/praktikum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title,
          file: fileData || null,
          praktikumType: type
        })
      });
      if (res.ok) {
        const data = await res.json();
        setModuleId(data.id);
        setModuleSaved(true);
        toast.success('Module created successfully');
        onCreated?.();
      } else {
        const errorData = await res.json();
        toast.error(`Failed to create module: ${errorData.error}`);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error creating module');
    } finally {
      setLoading(false);
    }
  };

const submitRegistration = async () => {
  try {
    const token = localStorage.getItem('adminToken');
    const res = await fetch('/api/admin/registration', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        link: registrationLink,
        praktikumType: type
      })
    });
    const data = await res.json();
    if (res.ok) {
      setRegistrationSaved(true);
      toast.success('Registration Link saved successfully');
    } else {
      toast.error(`Failed to save registration link: ${data.error}`);
    }
  } catch (err) {
    console.error('Error saving registration link:', err);
    toast.error('Error saving registration link');
  }
};

  const submitSingleSoftware = async (index: number) => {
    const req = softwareReqs[index];
    if (!req.name.trim()) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/software', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          name: req.name,
          link: req.link || null,
          praktikumType: type
        })
      });
      if (res.ok) {
        toast.success('Software requirement saved successfully');
        // Optionally, mark as saved or remove from list
      } else {
        toast.error('Failed to save software requirement');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error saving software requirement');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="space-y-6">
      {/* Module Information Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4 text-white">Module Information</h3>
        <form onSubmit={submitModule} className="space-y-4">
          <div>
            <label className="block text-white text-sm mb-1">Judul Modul</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Module title"
              className="w-full p-2 rounded bg-black/20 text-white border border-white/20"
              required
              disabled={moduleSaved}
            />
          </div>

          <div>
            <label className="block text-white text-sm mb-1">File Modul (PDF)</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={onFileChange}
              className="w-full text-white"
              disabled={moduleSaved}
            />
          </div>

          <div>
            <button
              disabled={loading || moduleSaved}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : moduleSaved ? 'Module Saved' : 'Save Module'}
            </button>
          </div>
        </form>
      </div>

      {/* Registration Link Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4 text-white">Link Registrasi</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-white text-sm mb-1">Link Registrasi</label>
            <input
              value={registrationLink}
              onChange={e => setRegistrationLink(e.target.value)}
              placeholder="https://example.com/register"
              className="w-full p-2 rounded bg-black/20 text-white border border-white/20"
              disabled={registrationSaved}
            />
          </div>

          <div>
            <button
              onClick={() => { if (registrationLink.trim()) submitRegistration(); }}
              disabled={loading || registrationSaved || !registrationLink.trim()}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : registrationSaved ? 'Registration Link Saved' : 'Save Registration Link'}
            </button>
          </div>
        </div>
      </div>

      {/* Software Requirements Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4 text-white">Software Requirements</h3>
        {!softwareSaved ? (
          <div className="space-y-4">
            <div className="space-y-4">
              {softwareReqs.map((req, index) => (
                <div key={index} className="bg-black/20 p-4 rounded space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">Software {index + 1}</span>
                    <div className="flex space-x-2">
                      {req.name.trim() !== '' && (
                        <button
                          type="button"
                          onClick={() => submitSingleSoftware(index)}
                          disabled={loading}
                          className="bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600 transition-colors disabled:opacity-50 text-sm"
                        >
                          Save
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSoftwareReqs(softwareReqs.filter((_, i) => i !== index))}
                        className="text-red-500 hover:text-red-400 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <input
                    value={req.name}
                    onChange={(e) => {
                      const updated = [...softwareReqs];
                      updated[index].name = e.target.value;
                      setSoftwareReqs(updated);
                    }}
                    placeholder="Software name"
                    className="w-full p-2 rounded bg-black/40 text-white border border-white/20"
                    required
                  />
                  <input
                    value={req.link}
                    onChange={(e) => {
                      const updated = [...softwareReqs];
                      updated[index].link = e.target.value;
                      setSoftwareReqs(updated);
                    }}
                    placeholder="Download link (optional)"
                    className="w-full p-2 rounded bg-black/40 text-white border border-white/20"
                  />
                </div>
              ))}
              <button
                type="submit"
                onClick={() => setSoftwareReqs([...softwareReqs, { name: '', link: '' }])}
                className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
              >
                Add Software Requirement
              </button>
            </div>
          </div>
        ) : (
          <div className="text-white text-center py-4">
            Software requirements have been saved successfully.
          </div>
        )}
      </div>




    </div>
  );
}
