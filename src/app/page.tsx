'use client'

import { useState, useEffect } from 'react'

const API_KEY = 'GtJMZ5jh13biQ8ZcHHaLZqU0JzT947cldjiQRSZe'
const camerasByRover = {
  curiosity: ["FHAZ", "RHAZ", "MAST", "CHEMCAM", "NAVCAM"],
  opportunity: ["FHAZ", "RHAZ", "NAVCAM", "PANCAM", "MINITES"],
  spirit: ["FHAZ", "RHAZ", "NAVCAM", "PANCAM", "MINITES"],
}

export default function Home() {
  const [rover, setRover] = useState("curiosity")
  const [camera, setCamera] = useState("")
  const [date, setDate] = useState("2015-06-03")
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)

  const [currentPage, setCurrentPage] = useState(1)
  const imagesPerPage = 12

  const fetchPhotos = async () => {
    setLoading(true)
    setPhotos([])
    setCurrentPage(1)
    try {
      let url = `https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos?earth_date=${date}&api_key=${API_KEY}`
      if (camera) url += `&camera=${camera}`

      const res = await fetch(url)
      const data = await res.json()
      setPhotos(data.photos || [])
    } catch (err) {
      console.error('Erro ao buscar fotos', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPhotos()
  }, [])

  // Paginação
  const totalPages = Math.ceil(photos.length / imagesPerPage)
  const indexOfLastImage = currentPage * imagesPerPage
  const indexOfFirstImage = indexOfLastImage - imagesPerPage
  const currentImages = photos.slice(indexOfFirstImage, indexOfLastImage)

  const handlePageClick = (page: number) => setCurrentPage(page)

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 pt-18">
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <select
          value={rover}
          onChange={(e) => { setRover(e.target.value); setCamera('') }}
          className='bg-zinc-900 text-zinc-200 border border-zinc-700 rounded-xl px-4 py-2
          focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400
          transition duration-200 hover:border-indigo-400 cursor-pointer font-bold '>
          <option value="curiosity">Curiosity</option>
          <option value="opportunity">Opportunity</option>
          <option value="spirit">Spirit</option>
        </select>

        <select
          value={camera}
          onChange={(e) => setCamera(e.target.value)}
          className="bg-zinc-900 text-zinc-200 border border-zinc-700 rounded-xl px-4 py-2
          focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400
          transition duration-200 hover:border-indigo-400 cursor-pointer font-bold">
          <option value="">Todas as Câmeras</option>
          {camerasByRover[rover].map((cam) => (
            <option key={cam} value={cam}>{cam}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-zinc-900 text-zinc-200 border border-zinc-700 rounded-xl px-4 py-2
          focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400
          transition duration-200 hover:border-indigo-400 cursor-pointer"
        />

        <button
          onClick={fetchPhotos}
          className='px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold transition duration-200'>
          Buscar
        </button>
      </div>

      {loading ? (
        <p className="text-center text-zinc-400">Carregando fotos...</p>
      ) : photos.length === 0 ? (
        <p className="text-center text-zinc-400">Nenhuma foto encontrada para esse filtro</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {currentImages.map((photo) => {
              const imgUrl = photo.img_src.replace("http://", "https://")
              const isImage = /\.(jpg|jpeg|png)$/i.test(imgUrl)
              if (!isImage) return null

              return (
                <div key={photo.id} className="bg-zinc-900 rounded-xl overflow-hidden shadow hover:shadow-lg transition">
                  <img
                    src={imgUrl}
                    alt={`Foto do rover ${photo.rover.name}`}
                    className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/no-image.png" }}
                  />
                  <div className="p-4 text-sm">
                    <p><span className="font-semibold text-indigo-400">Rover:</span> {photo.rover.name}</p>
                    <p><span className="font-semibold text-indigo-400">Câmera:</span> {photo.camera.name}</p>
                    <p><span className="font-semibold text-indigo-400">Data:</span> {photo.earth_date}</p>
                  </div>
                </div>
              )
            })}
          </div>
            {totalPages > 1 && (
              <nav className="mt-6 flex justify-center">
                <ul className="inline-flex space-x-2">
                  <li
                    className={`px-3 py-1 rounded-lg ${currentPage === 1 ? 'bg-zinc-700 cursor-not-allowed' : 'bg-zinc-900 cursor-pointer hover:bg-indigo-400 transition duration-200'}`}
                    onClick={() => currentPage > 1 && handlePageClick(currentPage - 1)}
                  >
                    Anterior
                  </li>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li
                      key={page}
                      className={`px-3 py-1 rounded-lg cursor-pointer ${currentPage === page ? 'bg-indigo-500 text-white' : 'bg-zinc-900 text-white hover:bg-indigo-400 transition duration-200'}`}
                      onClick={() => handlePageClick(page)}
                    >
                      {page}
                    </li>
                  ))}

                  <li
                    className={`px-3 py-1 rounded-lg ${currentPage === totalPages ? 'bg-zinc-700 cursor-not-allowed' : 'bg-zinc-900 cursor-pointer hover:bg-indigo-400 transition duration-200'}`}
                    onClick={() => currentPage < totalPages && handlePageClick(currentPage + 1)}
                  >
                    Próximo
                  </li>
                </ul>
              </nav>
            )}
          </>
        )}
    </div>
  )
}