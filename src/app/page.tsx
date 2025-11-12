'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { MapPin, Clock, Users, Star } from 'lucide-react'

export default function HomePage() {
  const [recentMatches, setRecentMatches] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchRecentMatches()
  }, [])

  const fetchRecentMatches = async () => {
    try {
      const { data, error } = await supabase
        .from('matches')
        .select('*')
        .eq('status', 'active')
        .gte('date', new Date().toISOString().split('T')[0])
        .order('created_at', { ascending: false })
        .limit(3)

      if (error) throw error
      setRecentMatches(data || [])
    } catch (error) {
      console.error('Error fetching matches:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-green-600">MatchHub</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            The easiest way to organize and join local football matches in your area. 
            Find players, book pitches, and get the game started!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/create-match" className="btn-primary text-lg px-8 py-3">
              Create a Match
            </Link>
            <Link href="/matches" className="btn-secondary text-lg px-8 py-3">
              Browse Matches
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How MatchHub Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Find Local Matches</h3>
              <p className="text-gray-600">
                Discover football matches happening near you with our location-based search.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick & Easy Booking</h3>
              <p className="text-gray-600">
                Join matches with just one click. Set your availability and get instant confirmations.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Build Your Community</h3>
              <p className="text-gray-600">
                Connect with local players and build a regular playing group in your area.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Matches Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Recent Matches</h2>
            <Link href="/matches" className="text-green-600 hover:text-green-700 font-medium">
              View All →
            </Link>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : recentMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentMatches.map((match: any) => (
                <div key={match.id} className="card">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-lg">{match.pitch_type}</h3>
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                      {match.current_players}/{match.max_players} players
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2" />
                      {match.location_name}
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2" />
                      {new Date(match.date).toLocaleDateString()} at {match.time}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-green-600">
                      {match.price_per_player ? `$${match.price_per_player}/player` : 
                       match.flat_fee ? `$${match.flat_fee} total` : 'Free'}
                    </span>
                    <Link 
                      href={`/matches/${match.id}`}
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-gray-400" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No matches yet</h3>
              <p className="text-gray-600 mb-6">Be the first to create a match in your area!</p>
              <Link href="/create-match" className="btn-primary">
                Create First Match
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-600">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Play?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of players who are already using MatchHub to organize their games.
          </p>
          <Link href="/auth/signup" className="bg-white text-green-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors text-lg">
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  )
}
