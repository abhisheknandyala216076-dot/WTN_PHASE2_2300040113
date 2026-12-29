package com.stayease.hotel.config;

import com.stayease.hotel.entity.Hotel;
import com.stayease.hotel.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final HotelRepository hotelRepository;

    @Override
    public void run(String... args) {
        if (hotelRepository.count() > 0) {
            return;
        }
        List<Hotel> hotels = List.of(
                Hotel.builder()
                        .name("The Azure Courtyard Goa")
                        .city("Goa")
                        .state("Goa")
                        .address("Calangute Beach Road, North Goa 403516")
                        .description("A tranquil coastal sanctuary nestled steps from Calangute's golden shoreline. Featuring Portuguese-inspired courtyards, a palm-shaded infinity pool, Ayurvedic spa pavilions, and wood-fired seaside dining.")
                        .starRating(5)
                        .averageRating(4.8)
                        .reviewCount(2)
                        .minPricePerNight(BigDecimal.valueOf(6800))
                        .imageUrl("https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Infinity Pool, Spa, Beach Access, Restaurant, Airport Shuttle, Bar, Parking")
                        .checkInTime("14:00")
                        .checkOutTime("11:00")
                        .phone("+91 832 227 8900")
                        .email("concierge@azurecourtyard.in")
                        .managerId(2L)
                        .active(true)
                        .build(),
                Hotel.builder()
                        .name("Haveli Amer Heritage")
                        .city("Jaipur")
                        .state("Rajasthan")
                        .address("Amber Fort Road, Pink City, Jaipur 302002")
                        .description("Restored 19th-century sandstone haveli offering carved jharokha balconies, rooftop views of the illuminated Aravalli hills, traditional Rajasthani thalis, and serene courtyard gardens.")
                        .starRating(5)
                        .averageRating(4.9)
                        .reviewCount(2)
                        .minPricePerNight(BigDecimal.valueOf(5900))
                        .imageUrl("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Swimming Pool, Rooftop Dining, Heritage Tours, Spa, Parking, Breakfast Included")
                        .checkInTime("14:00")
                        .checkOutTime("11:00")
                        .phone("+91 141 263 4400")
                        .email("reservations@haveliamer.in")
                        .managerId(2L)
                        .active(true)
                        .build(),
                Hotel.builder()
                        .name("Pichola Lakehouse Retreat")
                        .city("Udaipur")
                        .state("Rajasthan")
                        .address("Hanuman Ghat, Old City, Udaipur 313001")
                        .description("Boutique waterfront residence perched directly along Lake Pichola. Guests awaken to sunrise reflections over the Lake Palace and unwind with sunset boat excursions from our private jetty.")
                        .starRating(5)
                        .averageRating(4.7)
                        .reviewCount(1)
                        .minPricePerNight(BigDecimal.valueOf(7400))
                        .imageUrl("https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Lake View, Fine Dining, Spa, Breakfast Included, Boat Rides, Airport Shuttle")
                        .checkInTime("14:00")
                        .checkOutTime("12:00")
                        .phone("+91 294 243 1200")
                        .email("stay@picholalakehouse.in")
                        .managerId(3L)
                        .active(true)
                        .build(),
                Hotel.builder()
                        .name("The Meridian Marine Drive")
                        .city("Mumbai")
                        .state("Maharashtra")
                        .address("142 Netaji Subhash Chandra Bose Rd, Mumbai 400020")
                        .description("Sophisticated Art Deco business and leisure hotel overlooking the Arabian Sea. Ideally positioned minutes from Colaba, Fort, and Nariman Point with high-speed fiber offices and a sky lounge.")
                        .starRating(4)
                        .averageRating(4.5)
                        .reviewCount(1)
                        .minPricePerNight(BigDecimal.valueOf(5200))
                        .imageUrl("https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Gym, Business Center, Sea View, Restaurant, Concierge, Valet Parking")
                        .checkInTime("15:00")
                        .checkOutTime("12:00")
                        .phone("+91 22 6610 5500")
                        .email("desk@meridianmumbai.in")
                        .managerId(2L)
                        .active(true)
                        .build(),
                Hotel.builder()
                        .name("Indiranagar Urban Loft")
                        .city("Bengaluru")
                        .state("Karnataka")
                        .address("100 Feet Road, Indiranagar, Bengaluru 560038")
                        .description("Design-forward boutique hotel in the heart of Bengaluru's café and startup district. Featuring minimalist timber suites, specialty coffee bar, co-working atrium, and lush rooftop terrace.")
                        .starRating(4)
                        .averageRating(4.6)
                        .reviewCount(1)
                        .minPricePerNight(BigDecimal.valueOf(3900))
                        .imageUrl("https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Co-Working Space, Coffee Bar, Gym, Breakfast Included, Parking")
                        .checkInTime("14:00")
                        .checkOutTime("11:00")
                        .phone("+91 80 4112 7700")
                        .email("hello@urbanloftblr.in")
                        .managerId(3L)
                        .active(true)
                        .build(),
                Hotel.builder()
                        .name("Cedar Pine Chalet Manali")
                        .city("Manali")
                        .state("Himachal Pradesh")
                        .address("Old Manali Orchards, Kullu Valley 175131")
                        .description("Warm Himalayan lodge wrapped in apple orchards and deodar cedars. Cozy fireplaces, panoramic snow-peak balconies, organic mountain cuisine, and curated trek planning.")
                        .starRating(4)
                        .averageRating(4.7)
                        .reviewCount(1)
                        .minPricePerNight(BigDecimal.valueOf(4200))
                        .imageUrl("https://images.unsplash.com/photo-1501117716987-c8c394bb29df?auto=format&fit=crop&w=1200&q=80")
                        .galleryUrls("https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80,https://images.unsplash.com/photo-1587985064135-0366536eab42?auto=format&fit=crop&w=1200&q=80")
                        .amenities("Free Wi-Fi, Mountain View, Fireplace, Restaurant, Breakfast Included, Bonfire, Parking")
                        .checkInTime("13:00")
                        .checkOutTime("11:00")
                        .phone("+91 1902 254 880")
                        .email("bookings@cedarpinemanal.in")
                        .managerId(3L)
                        .active(true)
                        .build()
        );
        hotelRepository.saveAll(hotels);
        log.info("Seeded {} boutique hotels in hotel_db", hotels.size());
    }
}
