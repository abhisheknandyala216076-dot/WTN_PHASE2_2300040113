package com.stayease.room.config;

import com.stayease.room.entity.Room;
import com.stayease.room.entity.RoomCategory;
import com.stayease.room.entity.RoomStatus;
import com.stayease.room.repository.RoomCategoryRepository;
import com.stayease.room.repository.RoomRepository;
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

    private final RoomCategoryRepository categoryRepository;
    private final RoomRepository roomRepository;

    @Override
    public void run(String... args) {
        if (categoryRepository.count() > 0) {
            return;
        }
        // Seed 3 categories and 6 rooms for each of the 6 seeded hotels (IDs 1..6)
        seedHotel(1L,
                "Garden Courtyard Room", "King Bed", 380, 2, 6800,
                "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
                "Ocean Breeze Suite", "King Bed + Sofa", 620, 3, 11500,
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
                "Private Pool Villa", "King Bed", 980, 4, 18500,
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80");

        seedHotel(2L,
                "Heritage Deluxe Room", "Queen Bed", 360, 2, 5900,
                "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
                "Jharokha Royal Suite", "King Bed", 600, 3, 10200,
                "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
                "Maharaja Courtyard Suite", "2 King Beds", 920, 4, 16800,
                "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80");

        seedHotel(3L,
                "Lakeview Classic Room", "King Bed", 400, 2, 7400,
                "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80",
                "Pichola Balcony Suite", "King Bed + Daybed", 650, 3, 13200,
                "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
                "Waterfront Grand Pavilion", "King Bed", 1050, 4, 21000,
                "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80");

        seedHotel(4L,
                "Executive City King", "King Bed", 340, 2, 5200,
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
                "Marine Drive Sea Suite", "King Bed", 580, 3, 9800,
                "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80",
                "Art Deco Penthouse", "King Bed + Lounge", 890, 4, 15900,
                "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80");

        seedHotel(5L,
                "Minimalist Studio Loft", "Queen Bed", 310, 2, 3900,
                "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
                "Workation Terrace Suite", "King Bed", 500, 2, 6400,
                "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=80",
                "Skyline Family Duplex", "2 Queen Beds", 780, 4, 9800,
                "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80");

        seedHotel(6L,
                "Orchard Pine Room", "Queen Bed", 350, 2, 4200,
                "https://images.unsplash.com/photo-1587985064135-0366536eab42?auto=format&fit=crop&w=900&q=80",
                "Snow Peak Attic Suite", "King Bed", 560, 3, 7600,
                "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
                "Cedar Fireplace Cottage", "King Bed + Bunk", 860, 4, 12400,
                "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80");

        log.info("Seeded {} room categories and {} rooms in room_db", categoryRepository.count(), roomRepository.count());
    }

    private void seedHotel(Long hotelId,
                           String c1Name, String c1Bed, int c1Area, int c1Occ, int c1Price, String c1Img,
                           String c2Name, String c2Bed, int c2Area, int c2Occ, int c2Price, String c2Img,
                           String c3Name, String c3Bed, int c3Area, int c3Occ, int c3Price, String c3Img) {
        RoomCategory c1 = categoryRepository.save(RoomCategory.builder()
                .hotelId(hotelId).name(c1Name).bedType(c1Bed).areaSqFt(c1Area).maxOccupancy(c1Occ)
                .pricePerNight(BigDecimal.valueOf(c1Price)).imageUrl(c1Img)
                .description("Thoughtfully appointed room with natural linen bedding, rain shower, espresso station, and tranquil views.")
                .amenities("Wi-Fi, AC, Smart TV, Rain Shower, Tea & Coffee, Safe")
                .active(true).build());
        RoomCategory c2 = categoryRepository.save(RoomCategory.builder()
                .hotelId(hotelId).name(c2Name).bedType(c2Bed).areaSqFt(c2Area).maxOccupancy(c2Occ)
                .pricePerNight(BigDecimal.valueOf(c2Price)).imageUrl(c2Img)
                .description("Expansive suite with a separate seating parlour, private balcony, soaking tub, and complimentary breakfast.")
                .amenities("Wi-Fi, Balcony, Bathtub, Breakfast Included, Mini Bar, Smart TV")
                .active(true).build());
        RoomCategory c3 = categoryRepository.save(RoomCategory.builder()
                .hotelId(hotelId).name(c3Name).bedType(c3Bed).areaSqFt(c3Area).maxOccupancy(c3Occ)
                .pricePerNight(BigDecimal.valueOf(c3Price)).imageUrl(c3Img)
                .description("Signature flagship sanctuary offering generous living quarters, curated local art, butler assistance, and late checkout.")
                .amenities("Wi-Fi, Butler Service, Private Terrace, Breakfast Included, Mini Bar, Lounge Access")
                .active(true).build());

        roomRepository.saveAll(List.of(
                Room.builder().hotelId(hotelId).category(c1).roomNumber("101").floor(1).status(RoomStatus.AVAILABLE).build(),
                Room.builder().hotelId(hotelId).category(c1).roomNumber("102").floor(1).status(RoomStatus.AVAILABLE).build(),
                Room.builder().hotelId(hotelId).category(c2).roomNumber("201").floor(2).status(RoomStatus.AVAILABLE).build(),
                Room.builder().hotelId(hotelId).category(c2).roomNumber("202").floor(2).status(RoomStatus.AVAILABLE).build(),
                Room.builder().hotelId(hotelId).category(c3).roomNumber("301").floor(3).status(RoomStatus.AVAILABLE).build(),
                Room.builder().hotelId(hotelId).category(c3).roomNumber("302").floor(3).status(RoomStatus.AVAILABLE).build()
        ));
    }
}
