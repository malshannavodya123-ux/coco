ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([8902859.458539, 816435.256492, 8904922.188861, 817622.620254]);
var wms_layers = [];

var format_Unhealthytrees_0 = new ol.format.GeoJSON();
var features_Unhealthytrees_0 = format_Unhealthytrees_0.readFeatures(json_Unhealthytrees_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Unhealthytrees_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Unhealthytrees_0.addFeatures(features_Unhealthytrees_0);
var lyr_Unhealthytrees_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Unhealthytrees_0, 
                style: style_Unhealthytrees_0,
                popuplayertitle: 'Unhealthy trees',
                interactive: true,
    title: 'Unhealthy trees<br />\
    <img src="styles/legend/Unhealthytrees_0_0.png" /> 0.635 - 0.729<br />\
    <img src="styles/legend/Unhealthytrees_0_1.png" /> 0.729 - 0.779<br />\
    <img src="styles/legend/Unhealthytrees_0_2.png" /> 0.779 - 0.808<br />' });

lyr_Unhealthytrees_0.setVisible(true);
var layersList = [lyr_Unhealthytrees_0];
lyr_Unhealthytrees_0.set('fieldAliases', {'Id': 'Id', 'StateName': 'StateName', 'CroupName': 'CroupName', 'CroupHight': 'CroupHight', 'Co_Health': 'Co_Health', 'S_Moisture': 'S_Moisture', 'Cro_Yield': 'Cro_Yield', 'Age': 'Age', 'Disease': 'Disease', 'Field': 'Field', 'X_C': 'X_C', 'Y_C': 'Y_C', 'Y_CO': 'Y_CO', 'b1_NDVI': 'b1_NDVI', 'b2_NDVI': 'b2_NDVI', 'b1_SAVI': 'b1_SAVI', 'b2_SAVI': 'b2_SAVI', 'b1_NDRE': 'b1_NDRE', 'b2_NDRE': 'b2_NDRE', 'ELEVATION': 'ELEVATION', 'b1_GNDVI': 'b1_GNDVI', 'b2_GNDVI': 'b2_GNDVI', 'OSAVI': 'OSAVI', 'b1_NDVI_1': 'b1_NDVI_1', 'b2_NDVI_1': 'b2_NDVI_1', 'ZonalSt__1': 'ZonalSt__1', });
lyr_Unhealthytrees_0.set('fieldImages', {'Id': 'Range', 'StateName': 'TextEdit', 'CroupName': 'TextEdit', 'CroupHight': 'Range', 'Co_Health': 'TextEdit', 'S_Moisture': 'TextEdit', 'Cro_Yield': 'TextEdit', 'Age': 'TextEdit', 'Disease': 'TextEdit', 'Field': 'Range', 'X_C': 'TextEdit', 'Y_C': 'TextEdit', 'Y_CO': 'TextEdit', 'b1_NDVI': 'TextEdit', 'b2_NDVI': 'TextEdit', 'b1_SAVI': 'TextEdit', 'b2_SAVI': 'TextEdit', 'b1_NDRE': 'TextEdit', 'b2_NDRE': 'TextEdit', 'ELEVATION': 'TextEdit', 'b1_GNDVI': 'TextEdit', 'b2_GNDVI': 'TextEdit', 'OSAVI': 'TextEdit', 'b1_NDVI_1': 'TextEdit', 'b2_NDVI_1': 'TextEdit', 'ZonalSt__1': 'TextEdit', });
lyr_Unhealthytrees_0.set('fieldLabels', {'Id': 'no label', 'StateName': 'no label', 'CroupName': 'no label', 'CroupHight': 'no label', 'Co_Health': 'no label', 'S_Moisture': 'no label', 'Cro_Yield': 'no label', 'Age': 'no label', 'Disease': 'no label', 'Field': 'no label', 'X_C': 'no label', 'Y_C': 'no label', 'Y_CO': 'no label', 'b1_NDVI': 'no label', 'b2_NDVI': 'no label', 'b1_SAVI': 'no label', 'b2_SAVI': 'no label', 'b1_NDRE': 'no label', 'b2_NDRE': 'no label', 'ELEVATION': 'no label', 'b1_GNDVI': 'no label', 'b2_GNDVI': 'no label', 'OSAVI': 'no label', 'b1_NDVI_1': 'no label', 'b2_NDVI_1': 'no label', 'ZonalSt__1': 'no label', });
lyr_Unhealthytrees_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});