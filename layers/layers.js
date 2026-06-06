var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1 = new ol.format.GeoJSON();
var features_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1 = format_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.readFeatures(json_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.addFeatures(features_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1);
var lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1, 
                style: style_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1,
                popuplayertitle: 'DATA BANDAR UDARA DAN LAPANGAN TERBANG WILAYAH X - PAPUA - DATA BANDARA KOBU X ',
                interactive: true,
                title: '<img src="styles/legend/DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.png" /> DATA BANDAR UDARA DAN LAPANGAN TERBANG WILAYAH X - PAPUA - DATA BANDARA KOBU X '
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1];
lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.set('fieldAliases', {'IATA Code': 'IATA Code', 'ICAO Code': 'ICAO Code', 'Reference Code': 'Reference Code', 'Nama Bandara': 'Nama Bandara', 'Lokasi Bandara': 'Lokasi Bandara', 'Status Pengguna': 'Status Pengguna', 'Kelas Bandara': 'Kelas Bandara', 'Pengelola Bandara': 'Pengelola Bandara', 'Critical Aircraft': 'Critical Aircraft', 'Koordinat Lintang Desimal': 'Koordinat Lintang Desimal', 'Koordinat Lintang': 'Koordinat Lintang', 'Koordinat ARP': 'Koordinat ARP', 'Koordinat Bujur': 'Koordinat Bujur', 'Koordinat Bujur Desimal': 'Koordinat Bujur Desimal', 'Jarak ke kota': 'Jarak ke kota', 'Elevasi': 'Elevasi', 'Nomor R/W': 'Nomor R/W', 'Panjang R/W (m)': 'Panjang R/W (m)', 'Lebar R/W (m)': 'Lebar R/W (m)', 'R/W Surface': 'R/W Surface', 'Kategori PKP-PK': 'Kategori PKP-PK', 'Sertifikat 172': 'Sertifikat 172', 'Sertifikat 171': 'Sertifikat 171', 'Jam Operasional': 'Jam Operasional', });
lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.set('fieldImages', {'IATA Code': '', 'ICAO Code': '', 'Reference Code': '', 'Nama Bandara': '', 'Lokasi Bandara': '', 'Status Pengguna': '', 'Kelas Bandara': '', 'Pengelola Bandara': '', 'Critical Aircraft': '', 'Koordinat Lintang Desimal': '', 'Koordinat Lintang': '', 'Koordinat ARP': '', 'Koordinat Bujur': '', 'Koordinat Bujur Desimal': '', 'Jarak ke kota': '', 'Elevasi': '', 'Nomor R/W': '', 'Panjang R/W (m)': '', 'Lebar R/W (m)': '', 'R/W Surface': '', 'Kategori PKP-PK': '', 'Sertifikat 172': '', 'Sertifikat 171': '', 'Jam Operasional': '', });
lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.set('fieldLabels', {'IATA Code': 'inline label - always visible', 'ICAO Code': 'inline label - always visible', 'Reference Code': 'inline label - always visible', 'Nama Bandara': 'inline label - always visible', 'Lokasi Bandara': 'inline label - always visible', 'Status Pengguna': 'inline label - always visible', 'Kelas Bandara': 'inline label - always visible', 'Pengelola Bandara': 'inline label - always visible', 'Critical Aircraft': 'inline label - always visible', 'Koordinat Lintang Desimal': 'inline label - always visible', 'Koordinat Lintang': 'inline label - always visible', 'Koordinat ARP': 'inline label - always visible', 'Koordinat Bujur': 'inline label - always visible', 'Koordinat Bujur Desimal': 'inline label - always visible', 'Jarak ke kota': 'inline label - always visible', 'Elevasi': 'inline label - always visible', 'Nomor R/W': 'inline label - always visible', 'Panjang R/W (m)': 'inline label - always visible', 'Lebar R/W (m)': 'inline label - always visible', 'R/W Surface': 'inline label - always visible', 'Kategori PKP-PK': 'inline label - always visible', 'Sertifikat 172': 'inline label - always visible', 'Sertifikat 171': 'inline label - always visible', 'Jam Operasional': 'inline label - always visible', });
lyr_DATABANDARUDARADANLAPANGANTERBANGWILAYAHXPAPUADATABANDARAKOBUX_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});