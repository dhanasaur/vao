import React, { useState } from 'react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Toast from './components/Toast'

// Dashboard
import StatCard from './components/StatCard'
import ActivityFeed from './components/ActivityFeed'
import QuickActions from './components/QuickActions'
import AuctionWidget from './components/AuctionWidget'

// Quality
import QualityReviewTable from './components/QualityReviewTable'
import ReviewDetailPanel from './components/ReviewDetailPanel'

// Auctions
import AuctionControlTable from './components/AuctionControlTable'
import BidArenaPanel from './components/BidArenaPanel'

// Farmers
import FarmerRegistry from './components/FarmerRegistry'

// Reports
import ReportPage from './components/ReportPage'

// Data
import { lots as initialLots } from './data/lots'
import { auctions as initialAuctions } from './data/auctions'
import { farmers as initialFarmers } from './data/farmers'

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  
  // Data states
  const [qualityRows, setQualityRows] = useState(initialLots)
  const [auctionRows, setAuctionRows] = useState(initialAuctions)
  const [farmerRows, setFarmerRows] = useState(initialFarmers)

  // Selection states for detail panels
  const [selectedLot, setSelectedLot] = useState(null)
  const [selectedAuction, setSelectedAuction] = useState(null)

  // Top level KPIs/Badges
  const pendingQualityCount = qualityRows.filter(r => r.status === 'Pending Review').length
  const pendingFarmersCount = farmerRows.filter(r => r.status === 'Pending').length
  const activeListingsCount = auctionRows.filter(r => r.status !== 'Ended').length
  const liveAuctionsCount = auctionRows.filter(r => r.status === 'Live').length
  const totalFarmers = farmerRows.length

  const [notifCount, setNotifCount] = useState(pendingQualityCount + pendingFarmersCount)

  // Toast
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const showToast = (msg) => {
    setToastMessage(msg)
    setToastVisible(true)
  }

  // Action Handlers
  const handleConfirmQuality = (id, newScores) => {
    setQualityRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Confirmed ✓', scores: newScores } : r))
    setNotifCount(n => Math.max(0, n - 1))
    showToast(`Certificate issued for Lot ${id}`)
  }

  const handleRejectQuality = (id) => {
    setQualityRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r))
    setNotifCount(n => Math.max(0, n - 1))
    showToast(`Re-test requested for Lot ${id}`)
    setSelectedLot(null)
  }

  const handlePauseAuction = (id) => {
    setAuctionRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Paused' } : r))
    showToast(`Auction ${id} paused.`)
  }

  const handleEndAuction = (id) => {
    setAuctionRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Ended' } : r))
    showToast(`Auction ${id} has been ended explicitly.`)
    setSelectedAuction(null)
  }

  const handleApproveFarmer = (id) => {
    setFarmerRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Active' } : r))
    setNotifCount(n => Math.max(0, n - 1))
    showToast(`Farmer registration approved.`)
  }

  const handleSuspendFarmer = (id) => {
    setFarmerRows(prev => prev.map(r => r.id === id ? { ...r, status: 'Suspended' } : r))
    showToast(`Farmer suspended due to compliance violation.`)
  }

  // Renders
  const renderDashboard = () => (
    <div style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard label="Pending Quality Reviews" value={pendingQualityCount.toString()} color="amber-gov" pulse={pendingQualityCount > 0} />
        <StatCard label="Active Listings" value={activeListingsCount.toString()} color="olive" />
        <StatCard label="Live Auctions" value={liveAuctionsCount.toString()} color="red-gov" pulse={liveAuctionsCount > 0} />
        <StatCard label="Farmers Registered" value={totalFarmers.toString()} color="blue-gov" />
      </div>

      <div className="grid grid-cols-5 gap-6 mb-8 min-h-[320px]">
        <div className="col-span-3 flex flex-col">
          <ActivityFeed />
        </div>
        <div className="col-span-2 flex flex-col">
          <QuickActions setActivePage={setActivePage} />
        </div>
      </div>

      <AuctionWidget auctions={auctionRows} />
    </div>
  )

  const renderQuality = () => (
    <div className={`grid ${selectedLot ? 'grid-cols-5 gap-8' : 'grid-cols-1'} h-full pb-8`} style={{ maxWidth: selectedLot ? 1600 : 1200, margin: '0 auto' }}>
      <div className={selectedLot ? 'col-span-2' : ''} style={{ height: '100%', overflow: 'hidden' }}>
        <QualityReviewTable 
          rows={qualityRows} 
          selectedLot={selectedLot} 
          onSelectRow={setSelectedLot} 
        />
      </div>
      {selectedLot && (
        <div className="col-span-3" style={{ height: '100%', overflow: 'hidden' }}>
          <ReviewDetailPanel 
            lot={selectedLot} 
            onConfirm={handleConfirmQuality}
            onReject={handleRejectQuality}
          />
        </div>
      )}
    </div>
  )

  const renderAuction = () => (
    <div className={`grid ${selectedAuction ? 'grid-cols-5 gap-8' : 'grid-cols-1'} h-full pb-8`} style={{ maxWidth: selectedAuction ? 1600 : 1200, margin: '0 auto' }}>
      <div className={selectedAuction ? 'col-span-2' : ''} style={{ height: '100%', overflow: 'hidden' }}>
        <AuctionControlTable 
          rows={auctionRows} 
          selectedLot={selectedAuction} 
          onSelectRow={setSelectedAuction} 
        />
      </div>
      {selectedAuction && (
        <div className="col-span-3" style={{ height: '100%', overflow: 'hidden' }}>
          <BidArenaPanel 
            lot={selectedAuction} 
            onPause={() => handlePauseAuction(selectedAuction.id)}
            onEnd={() => handleEndAuction(selectedAuction.id)}
          />
        </div>
      )}
    </div>
  )

  const renderFarmers = () => {
    const pendingFarmers = farmerRows.filter(r => r.status === 'Pending')
    return (
      <div className="h-full pb-6" style={{ maxWidth: 1400, margin: '0 auto' }}>
        <FarmerRegistry 
          rows={farmerRows} 
          pendingRows={pendingFarmers} 
          onApprove={handleApproveFarmer}
          onSuspend={handleSuspendFarmer}
        />
      </div>
    )
  }

  const renderReports = () => (
    <div className="h-full pb-6 flex flex-col justify-start" style={{ maxWidth: 1200, margin: '0 auto' }}>
      <ReportPage onGenerateReport={() => showToast('Report generated: FARMCARE-IND-Palampur-Jun2025.pdf')} />
    </div>
  )

  return (
    <div className="flex h-screen bg-cream antialiased text-charcoal" style={{ minWidth: 1280 }}>
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        pendingQuality={pendingQualityCount}
        pendingFarmers={pendingFarmersCount}
      />
      
      <div className="flex flex-col flex-1 relative overflow-hidden">
        <Header activePage={activePage} notifCount={notifCount} />
        
        <main className="flex-1 p-8 overflow-y-auto overflow-x-hidden relative">
          {activePage === 'dashboard' && renderDashboard()}
          {activePage === 'quality'   && renderQuality()}
          {activePage === 'auction'   && renderAuction()}
          {activePage === 'farmers'   && renderFarmers()}
          {activePage === 'reports'   && renderReports()}
        </main>
      </div>

      <Toast visible={toastVisible} message={toastMessage} onClose={() => setToastVisible(false)} />
    </div>
  )
}

export default App
