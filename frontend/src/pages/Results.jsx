import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { ArrowLeft, AlertCircle, CheckCircle, Download, ExternalLink } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = location.state || {};

  const generatePDF = () => {
    try {
      const doc = new jsPDF();
      
      // Add Header
      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, 210, 40, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text('MediIntel AI - Medical Analysis Report', 20, 25);
      
      // Reset Text Color
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Report Generated: ${new Date().toLocaleString()}`, 20, 50);
      
      // Primary Diagnosis
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Primary Diagnosis:', 20, 65);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(99, 102, 241);
      doc.text(result.diagnosis, 75, 65);
      
      doc.setTextColor(0, 0, 0);
      doc.text(`Confidence Score: ${Math.round(result.confidence * 100)}%`, 20, 75);

      // AI Explanation
      doc.setFont('helvetica', 'bold');
      doc.text('AI Explanation:', 20, 90);
      doc.setFont('helvetica', 'normal');
      const splitExplanation = doc.splitTextToSize(result.explanation, 170);
      doc.text(splitExplanation, 20, 100);

      // Symptoms Table
      autoTable(doc, {
        startY: 120,
        head: [['Extracted Symptoms']],
        body: result.extracted_symptoms.map(s => [s]),
        headStyles: { fillColor: [99, 102, 241] }
      });

      // Recommendations Table
      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 10,
        head: [['Medical Recommendations']],
        body: result.recommendations.map(r => [r]),
        headStyles: { fillColor: [16, 185, 129] }
      });

      // Footer
      doc.setFontSize(10);
      doc.setTextColor(150, 150, 150);
      doc.text('Disclaimer: This is an AI-generated report for academic purposes and should not be used as professional medical advice.', 20, 280);
      
      doc.save(`MediIntel_Report_${result.diagnosis}.pdf`);
    } catch (error) {
      console.error("PDF Generation Error:", error);
      alert("Failed to generate PDF. Check console for details.");
    }
  };

  if (!result) {
    return <div className="container">No results found.</div>;
  }

  const chartData = result.all_predictions.map(p => ({
    name: p.disease,
    value: Math.round(p.probability * 100)
  }));

  const COLORS = ['#6366f1', '#22d3ee', '#f43f5e'];

  return (
    <div className="container">
      <button onClick={() => navigate('/')} className="btn" style={{color: '#94a3b8', marginBottom: '2rem'}}>
        <ArrowLeft size={18} /> Back to Search
      </button>

      {result.critical_warning && (
        <div style={{
          background: 'rgba(244, 63, 94, 0.2)', 
          border: '1px solid #f43f5e', 
          padding: '1.5rem', 
          borderRadius: '16px', 
          display: 'flex', 
          gap: '1rem',
          marginBottom: '2rem',
          alignItems: 'center',
          color: '#f43f5e',
          fontWeight: 'bold'
        }}>
          <AlertCircle size={32} />
          <p>{result.critical_warning}</p>
        </div>
      )}

      <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem'}}>
        <div className="glass-card" style={{padding: '2.5rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem'}}>
            <div>
              <h4 style={{color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '0.5rem'}}>Primary Diagnosis</h4>
              <h2 style={{fontSize: '2.5rem', color: '#fff'}}>{result.diagnosis}</h2>
            </div>
            <div style={{textAlign: 'right'}}>
              <h4 style={{color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '0.5rem'}}>Confidence</h4>
              <h2 style={{fontSize: '2.5rem', color: '#22d3ee'}}>{Math.round(result.confidence * 100)}%</h2>
            </div>
          </div>

          <div style={{marginBottom: '2.5rem'}}>
            <h4 style={{color: '#94a3b8', marginBottom: '1rem'}}>AI Explanation (Core XAI)</h4>
            <p style={{lineHeight: '1.6', color: '#cbd5e1', background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid #6366f1'}}>
              {result.explanation}
            </p>
          </div>

          <div style={{marginBottom: '2rem'}}>
            <h4 style={{color: '#94a3b8', marginBottom: '1rem'}}>Extracted Symptoms</h4>
            <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
              {result.extracted_symptoms.map((s, i) => (
                <span key={i} style={{background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', padding: '6px 14px', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid rgba(99,102,241,0.3)'}}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{color: '#94a3b8', marginBottom: '1rem'}}>Recommendations</h4>
            <ul style={{listStyle: 'none'}}>
              {result.recommendations.map((r, i) => (
                <li key={i} style={{marginBottom: '0.8rem', display: 'flex', gap: '10px', color: '#cbd5e1'}}>
                  <CheckCircle size={18} style={{color: '#10b981', flexShrink: 0}} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          <div className="glass-card" style={{padding: '2rem', height: '350px'}}>
            <h4 style={{color: '#94a3b8', marginBottom: '1rem'}}>Probability Distribution</h4>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff'}}
                  itemStyle={{color: '#fff'}}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '-1rem'}}>
               {chartData.map((entry, index) => (
                 <div key={index} style={{display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem'}}>
                   <div style={{width: '10px', height: '10px', borderRadius: '2px', background: COLORS[index % COLORS.length]}}></div>
                   <span>{entry.name}</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="glass-card" style={{padding: '2rem'}}>
            <h4 style={{color: '#94a3b8', marginBottom: '1.5rem'}}>Next Steps</h4>
            <button 
              className="btn btn-primary" 
              style={{width: '100%', marginBottom: '1rem'}}
              onClick={generatePDF}
            >
              <Download size={18} /> Download Report (PDF)
            </button>
            <button 
              className="btn" 
              style={{width: '100%', border: '1px solid var(--glass-border)', color: '#fff'}}
              onClick={() => window.open(`https://www.google.com/maps/search/doctors+near+me`, '_blank')}
            >
              <ExternalLink size={18} /> Find Nearby Doctors
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
