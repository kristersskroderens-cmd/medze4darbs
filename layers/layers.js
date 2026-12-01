var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KKParcel_1 = new ol.format.GeoJSON();
var features_KKParcel_1 = format_KKParcel_1.readFeatures(json_KKParcel_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKParcel_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKParcel_1.addFeatures(features_KKParcel_1);
var lyr_KKParcel_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKParcel_1, 
                style: style_KKParcel_1,
                popuplayertitle: 'KKParcel',
                interactive: true,
    title: 'KKParcel<br />\
    <img src="styles/legend/KKParcel_1_0.png" /> Fiziska persona<br />\
    <img src="styles/legend/KKParcel_1_1.png" /> Jaukta statusa<br />\
    <img src="styles/legend/KKParcel_1_2.png" /> Juridiska persona<br />\
    <img src="styles/legend/KKParcel_1_3.png" /> Pašvaldība<br />\
    <img src="styles/legend/KKParcel_1_4.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_KKParcel_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_KKParcel_1];
lyr_KKParcel_1.set('fieldAliases', {'CODE': 'CODE', 'GEOM_ACT_D': 'GEOM_ACT_D', 'OBJECTCODE': 'OBJECTCODE', 'AREA_SCALE': 'AREA_SCALE', 'GROUP_CODE': 'GROUP_CODE', 'Īpasnieks': 'Īpasnieks', });
lyr_KKParcel_1.set('fieldImages', {'CODE': 'TextEdit', 'GEOM_ACT_D': 'DateTime', 'OBJECTCODE': 'TextEdit', 'AREA_SCALE': 'TextEdit', 'GROUP_CODE': 'TextEdit', 'Īpasnieks': 'TextEdit', });
lyr_KKParcel_1.set('fieldLabels', {'CODE': 'no label', 'GEOM_ACT_D': 'no label', 'OBJECTCODE': 'no label', 'AREA_SCALE': 'no label', 'GROUP_CODE': 'no label', 'Īpasnieks': 'no label', });
lyr_KKParcel_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});