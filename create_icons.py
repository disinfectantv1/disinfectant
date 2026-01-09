#!/usr/bin/env python3
import struct
import zlib

def create_png_icon(size, output_file):
    """Create a simple PNG icon with red background and white bookmark shape"""
    width = size
    height = size

    # RGB color values
    red_bg = (0xef, 0x44, 0x44)
    white = (0xff, 0xff, 0xff)

    # Create pixel data
    pixels = []
    for y in range(height):
        row = []
        for x in range(width):
            # Simple bookmark shape
            bookmark_width = width * 0.5
            bookmark_height = height * 0.6

            x_offset = (width - bookmark_width) / 2
            y_offset = (height - bookmark_height) / 2

            # Check if pixel is inside bookmark shape
            if (x >= x_offset and x < width - x_offset and
                y >= y_offset and y < height - y_offset):
                # Create a simple bookmark outline
                if (x < x_offset + 5 or x >= width - x_offset - 5 or
                    y < y_offset + 5 or y >= height - y_offset - 5):
                    row.extend(white)
                else:
                    row.extend(red_bg)
            else:
                row.extend(red_bg)

        # Add filter type byte (0 = no filter)
        pixels.append(bytes([0] + row))

    # Flatten pixel data
    raw_data = b''.join(pixels)

    # Compress pixel data
    compressed_data = zlib.compress(raw_data, 9)

    # Create PNG chunks
    def make_chunk(chunk_type, data):
        chunk = chunk_type + data
        crc = zlib.crc32(chunk) & 0xffffffff
        return struct.pack('>I', len(data)) + chunk + struct.pack('>I', crc)

    # PNG signature
    png_signature = b'\x89PNG\r\n\x1a\n'

    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    ihdr_chunk = make_chunk(b'IHDR', ihdr_data)

    # IDAT chunk
    idat_chunk = make_chunk(b'IDAT', compressed_data)

    # IEND chunk
    iend_chunk = make_chunk(b'IEND', b'')

    # Combine all parts
    png_data = png_signature + ihdr_chunk + idat_chunk + iend_chunk

    # Write to file
    with open(output_file, 'wb') as f:
        f.write(png_data)

    print(f'Created {output_file}')

if __name__ == '__main__':
    create_png_icon(192, 'icon-192.png')
    create_png_icon(512, 'icon-512.png')
    print('Icons created successfully!')
