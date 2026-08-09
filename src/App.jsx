import React, { useState } from 'react';
import { 
  Camera, MapPin, CheckCircle, 
  ThumbsUp, Send, Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('report');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  
  const [issues, setIssues] = useState([
    {
      id: 1,
      title: 'Deep Pothole on Main Road',
      category: 'Road Infrastructure',
      severity: 'High',
      status: 'Pending',
      location: 'MG Road, Near City Mall',
      upvotes: 14,
      image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&auto=format&fit=crop&q=60',
      time: '2 hours ago'
    },
    {
      id: 2,
      title: 'Overflowing Garbage Bin',
      category: 'Sanitation',
      severity: 'Medium',
      status: 'In Progress',
      location: 'Station Road, Sector 4',
      upvotes: 8,
      image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=60',
      time: '5 hours ago'
    }
  ]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setIsAnalyzing(true);
      setAiResult(null);

      setTimeout(() => {
        setIsAnalyzing(false);
        setAiResult({
          category: 'Road Infrastructure Damage',
          severity: 'Critical (4/5)',
          description: 'AI detected severe asphalt crack & pothole creating traffic hazard.',
          actionNeeded: 'Urgent Road Patching'
        });
      }, 2000);
    }
  };

  const handleUpvote = (id) => {
    setIssues(issues.map(item => 
      item.id === id ? { ...item, upvotes: item.upvotes + 1 } : item
    ));
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#1e293b', color: '#fff', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '20px', fontWeight: 'bold' }}>
          <Sparkles color="#38bdf8" />
          <span>CivicLens <span style={{ color: '#38bdf8' }}>AI</span></span>
        </div>
        <nav style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={() => setActiveTab('report')} 
            style={{ background: activeTab === 'report' ? '#0284c7' : 'transparent', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            Report Issue
          </button>
          <button 
            onClick={() => setActiveTab('feed')} 
            style={{ background: activeTab === 'feed' ? '#0284c7' : 'transparent', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            Live Feed
          </button>
          <button 
            onClick={() => setActiveTab('admin')} 
            style={{ background: activeTab === 'admin' ? '#0284c7' : 'transparent', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            Admin Portal
          </button>
        </nav>
      </header>

      <main style={{ maxWidth: '900px', margin: '32px auto', padding: '0 16px' }}>
        
        {/* REPORT TAB */}
        {activeTab === 'report' && (
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '8px', color: '#0f172a' }}>🚨 Snap & Report Civic Issue</h2>
            <p style={{ color: '#64748b', marginBottom: '24px' }}>Upload a photo and let CivicLens AI auto-detect the problem and urgency.</p>

            <div style={{ border: '2px dashed #cbd5e1', padding: '32px', textAlign: 'center', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f1f5f9' }}>
              <input type="file" accept="image/*" onChange={handleImageUpload} id="fileInput" style={{ display: 'none' }} />
              <label htmlFor="fileInput" style={{ cursor: 'pointer' }}>
                <Camera size={48} color="#64748b" style={{ marginBottom: '8px' }} />
                <p style={{ fontWeight: 'bold', color: '#334155' }}>Click to Upload Photo</p>
                <p style={{ fontSize: '12px', color: '#94a3b8' }}>PNG, JPG up to 10MB</p>
              </label>
            </div>

            {selectedImage && (
              <div style={{ marginTop: '24px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                <img src={selectedImage} alt="Uploaded Issue" style={{ width: '250px', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
                
                <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  {isAnalyzing ? (
                    <div style={{ color: '#0284c7', fontWeight: 'bold' }}>
                      ⚡ AI scanning image for defect & severity...
                    </div>
                  ) : aiResult ? (
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#16a34a', fontWeight: 'bold', marginBottom: '12px' }}>
                        <CheckCircle size={18} /> AI Analysis Complete
                      </div>
                      <p><strong>Category:</strong> {aiResult.category}</p>
                      <p><strong>Detected Severity:</strong> <span style={{ color: '#dc2626', fontWeight: 'bold' }}>{aiResult.severity}</span></p>
                      <p style={{ fontSize: '14px', color: '#475569', marginTop: '8px' }}>{aiResult.description}</p>
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontWeight: 'bold', fontSize: '14px', display: 'block', marginBottom: '4px' }}>Location / Landmark</label>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '8px 12px' }}>
                  <MapPin size={18} color="#64748b" style={{ marginRight: '8px' }} />
                  <input type="text" placeholder="e.g. Near Shivajinagar Bus Stand" style={{ border: 'none', outline: 'none', width: '100%' }} />
                </div>
              </div>

              <button style={{ backgroundColor: '#0284c7', color: '#fff', padding: '12px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <Send size={18} /> Submit Issue to Authorities
              </button>
            </div>
          </div>
        )}

        {/* FEED TAB */}
        {activeTab === 'feed' && (
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '16px' }}>📢 Community Live Feed</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {issues.map(issue => (
                <div key={issue.id} style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '16px', display: 'flex', gap: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                  <img src={issue.image} alt={issue.title} style={{ width: '120px', height: '100px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h3 style={{ fontWeight: 'bold', fontSize: '18px', margin: 0 }}>{issue.title}</h3>
                      <span style={{ 
                        backgroundColor: issue.status === 'Pending' ? '#fef3c7' : '#dcfce7', 
                        color: issue.status === 'Pending' ? '#d97706' : '#15803d',
                        padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' 
                      }}>
                        {issue.status}
                      </span>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0' }}><MapPin size={14} /> {issue.location}</p>
                    <div style={{ marginTop: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <button onClick={() => handleUpvote(issue.id)} style={{ background: '#f1f5f9', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ThumbsUp size={14} /> Upvote ({issue.upvotes})
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADMIN TAB */}
        {activeTab === 'admin' && (
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '16px' }}>🏛️ Municipal Authority Portal</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                  <th style={{ padding: '12px' }}>Issue</th>
                  <th style={{ padding: '12px' }}>Category</th>
                  <th style={{ padding: '12px' }}>Severity</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {issues.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>{item.title}</td>
                    <td style={{ padding: '12px' }}>{item.category}</td>
                    <td style={{ padding: '12px', color: item.severity === 'High' ? '#dc2626' : '#d97706' }}>{item.severity}</td>
                    <td style={{ padding: '12px' }}>{item.status}</td>
                    <td style={{ padding: '12px' }}>
                      <button style={{ backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>
                        Mark Resolved
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>
    </div>
  );
}