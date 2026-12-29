package com.stayease.room.service;

import com.stayease.room.dto.RoomDto;
import com.stayease.room.dto.RoomRequest;
import com.stayease.room.entity.Room;
import com.stayease.room.entity.RoomCategory;
import com.stayease.room.entity.RoomStatus;
import com.stayease.room.exception.ConflictException;
import com.stayease.room.repository.RoomCategoryRepository;
import com.stayease.room.repository.RoomRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RoomServiceTest {

    @Mock private RoomCategoryRepository categoryRepository;
    @Mock private RoomRepository roomRepository;
    @InjectMocks private RoomService roomService;

    @Test
    void createRoom_duplicateRoomNumber_throwsConflict() {
        RoomRequest req = new RoomRequest();
        req.setHotelId(1L);
        req.setCategoryId(2L);
        req.setRoomNumber("101");

        when(roomRepository.existsByHotelIdAndRoomNumber(1L, "101")).thenReturn(true);

        assertThatThrownBy(() -> roomService.createRoom(req))
                .isInstanceOf(ConflictException.class);
        verify(roomRepository, never()).save(any());
    }

    @Test
    void updateRoomStatus_updatesSuccessfully() {
        RoomCategory cat = RoomCategory.builder().id(1L).name("Suite").pricePerNight(BigDecimal.valueOf(9000)).maxOccupancy(3).build();
        Room room = Room.builder().id(5L).hotelId(1L).category(cat).roomNumber("201").status(RoomStatus.AVAILABLE).build();
        when(roomRepository.findById(5L)).thenReturn(Optional.of(room));
        when(roomRepository.save(any(Room.class))).thenAnswer(inv -> inv.getArgument(0));

        RoomDto dto = roomService.updateRoomStatus(5L, RoomStatus.OCCUPIED);
        assertThat(dto.getStatus()).isEqualTo(RoomStatus.OCCUPIED);
    }
}
