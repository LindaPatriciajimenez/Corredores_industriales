var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Municipios_EdoMex_1 = new ol.format.GeoJSON();
var features_Municipios_EdoMex_1 = format_Municipios_EdoMex_1.readFeatures(json_Municipios_EdoMex_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Municipios_EdoMex_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Municipios_EdoMex_1.addFeatures(features_Municipios_EdoMex_1);
var lyr_Municipios_EdoMex_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Municipios_EdoMex_1, 
                style: style_Municipios_EdoMex_1,
                popuplayertitle: 'Municipios_EdoMex',
                interactive: true,
                title: '<img src="styles/legend/Municipios_EdoMex_1.png" /> Municipios_EdoMex'
            });
var format_Industrias_EdoMex_2 = new ol.format.GeoJSON();
var features_Industrias_EdoMex_2 = format_Industrias_EdoMex_2.readFeatures(json_Industrias_EdoMex_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Industrias_EdoMex_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Industrias_EdoMex_2.addFeatures(features_Industrias_EdoMex_2);
var lyr_Industrias_EdoMex_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Industrias_EdoMex_2, 
                style: style_Industrias_EdoMex_2,
                popuplayertitle: 'Industrias_EdoMex',
                interactive: true,
                title: '<img src="styles/legend/Industrias_EdoMex_2.png" /> Industrias_EdoMex'
            });
var format_Corredores_Industriales_3 = new ol.format.GeoJSON();
var features_Corredores_Industriales_3 = format_Corredores_Industriales_3.readFeatures(json_Corredores_Industriales_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corredores_Industriales_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corredores_Industriales_3.addFeatures(features_Corredores_Industriales_3);
var lyr_Corredores_Industriales_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corredores_Industriales_3, 
                style: style_Corredores_Industriales_3,
                popuplayertitle: 'Corredores_Industriales',
                interactive: true,
    title: 'Corredores_Industriales<br />\
    <img src="styles/legend/Corredores_Industriales_3_0.png" /> 11 - 11.4<br />\
    <img src="styles/legend/Corredores_Industriales_3_1.png" /> 11.4 - 11.8<br />\
    <img src="styles/legend/Corredores_Industriales_3_2.png" /> 11.8 - 12.2<br />\
    <img src="styles/legend/Corredores_Industriales_3_3.png" /> 12.2 - 12.6<br />\
    <img src="styles/legend/Corredores_Industriales_3_4.png" /> 12.6 - 13<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_Municipios_EdoMex_1.setVisible(true);lyr_Industrias_EdoMex_2.setVisible(true);lyr_Corredores_Industriales_3.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_Municipios_EdoMex_1,lyr_Industrias_EdoMex_2,lyr_Corredores_Industriales_3];
lyr_Municipios_EdoMex_1.set('fieldAliases', {'CVE_ENT': 'CVE_ENT', 'NOM_MUN': 'NOM_MUN', 'CVEMUN': 'CVEMUN', });
lyr_Industrias_EdoMex_2.set('fieldAliases', {'id': 'id', 'clee': 'clee', 'nom_estab': 'nom_estab', 'raz_social': 'raz_social', 'codigo_act': 'codigo_act', 'nombre_act': 'nombre_act', 'per_ocu': 'per_ocu', 'tipo_vial': 'tipo_vial', 'nom_vial': 'nom_vial', 'tipo_v_e_1': 'tipo_v_e_1', 'nom_v_e_1': 'nom_v_e_1', 'tipo_v_e_2': 'tipo_v_e_2', 'nom_v_e_2': 'nom_v_e_2', 'tipo_v_e_3': 'tipo_v_e_3', 'nom_v_e_3': 'nom_v_e_3', 'numero_ext': 'numero_ext', 'letra_ext': 'letra_ext', 'edificio': 'edificio', 'edificio_e': 'edificio_e', 'numero_int': 'numero_int', 'letra_int': 'letra_int', 'tipo_asent': 'tipo_asent', 'nomb_asent': 'nomb_asent', 'tipoCenCom': 'tipoCenCom', 'nom_CenCom': 'nom_CenCom', 'num_local': 'num_local', 'cod_postal': 'cod_postal', 'cve_ent': 'cve_ent', 'entidad': 'entidad', 'cve_mun': 'cve_mun', 'municipio': 'municipio', 'cve_loc': 'cve_loc', 'localidad': 'localidad', 'ageb': 'ageb', 'manzana': 'manzana', 'telefono': 'telefono', 'correoelec': 'correoelec', 'www': 'www', 'tipoUniEco': 'tipoUniEco', 'latitud': 'latitud', 'longitud': 'longitud', 'fecha_alta': 'fecha_alta', });
lyr_Corredores_Industriales_3.set('fieldAliases', {'Rutas': 'Rutas', 'Seguridad': 'Seguridad', 'Peaje': 'Peaje', 'Combust': 'Combust', 'Congestion': 'Congestion', 'Restric': 'Restric', 'Long_km': 'Long_km', 'SEGURIDA_1': 'SEGURIDA_1', 'PEAJE_1': 'PEAJE_1', 'COMBUST_1': 'COMBUST_1', 'Total': 'Total', });
lyr_Municipios_EdoMex_1.set('fieldImages', {'CVE_ENT': 'TextEdit', 'NOM_MUN': 'TextEdit', 'CVEMUN': 'TextEdit', });
lyr_Industrias_EdoMex_2.set('fieldImages', {'id': '', 'clee': '', 'nom_estab': '', 'raz_social': '', 'codigo_act': '', 'nombre_act': '', 'per_ocu': '', 'tipo_vial': '', 'nom_vial': '', 'tipo_v_e_1': '', 'nom_v_e_1': '', 'tipo_v_e_2': '', 'nom_v_e_2': '', 'tipo_v_e_3': '', 'nom_v_e_3': '', 'numero_ext': '', 'letra_ext': '', 'edificio': '', 'edificio_e': '', 'numero_int': '', 'letra_int': '', 'tipo_asent': '', 'nomb_asent': '', 'tipoCenCom': '', 'nom_CenCom': '', 'num_local': '', 'cod_postal': '', 'cve_ent': '', 'entidad': '', 'cve_mun': '', 'municipio': '', 'cve_loc': '', 'localidad': '', 'ageb': '', 'manzana': '', 'telefono': '', 'correoelec': '', 'www': '', 'tipoUniEco': '', 'latitud': '', 'longitud': '', 'fecha_alta': '', });
lyr_Corredores_Industriales_3.set('fieldImages', {'Rutas': 'TextEdit', 'Seguridad': 'TextEdit', 'Peaje': 'TextEdit', 'Combust': 'TextEdit', 'Congestion': 'TextEdit', 'Restric': 'TextEdit', 'Long_km': 'TextEdit', 'SEGURIDA_1': 'TextEdit', 'PEAJE_1': 'TextEdit', 'COMBUST_1': 'TextEdit', 'Total': 'Range', });
lyr_Municipios_EdoMex_1.set('fieldLabels', {'CVE_ENT': 'no label', 'NOM_MUN': 'no label', 'CVEMUN': 'no label', });
lyr_Industrias_EdoMex_2.set('fieldLabels', {'id': 'no label', 'clee': 'no label', 'nom_estab': 'no label', 'raz_social': 'no label', 'codigo_act': 'no label', 'nombre_act': 'no label', 'per_ocu': 'no label', 'tipo_vial': 'no label', 'nom_vial': 'no label', 'tipo_v_e_1': 'no label', 'nom_v_e_1': 'no label', 'tipo_v_e_2': 'no label', 'nom_v_e_2': 'no label', 'tipo_v_e_3': 'no label', 'nom_v_e_3': 'no label', 'numero_ext': 'no label', 'letra_ext': 'no label', 'edificio': 'no label', 'edificio_e': 'no label', 'numero_int': 'no label', 'letra_int': 'no label', 'tipo_asent': 'no label', 'nomb_asent': 'no label', 'tipoCenCom': 'no label', 'nom_CenCom': 'no label', 'num_local': 'no label', 'cod_postal': 'no label', 'cve_ent': 'no label', 'entidad': 'no label', 'cve_mun': 'no label', 'municipio': 'no label', 'cve_loc': 'no label', 'localidad': 'no label', 'ageb': 'no label', 'manzana': 'no label', 'telefono': 'no label', 'correoelec': 'no label', 'www': 'no label', 'tipoUniEco': 'no label', 'latitud': 'no label', 'longitud': 'no label', 'fecha_alta': 'no label', });
lyr_Corredores_Industriales_3.set('fieldLabels', {'Rutas': 'inline label - always visible', 'Seguridad': 'no label', 'Peaje': 'no label', 'Combust': 'no label', 'Congestion': 'no label', 'Restric': 'no label', 'Long_km': 'no label', 'SEGURIDA_1': 'no label', 'PEAJE_1': 'no label', 'COMBUST_1': 'no label', 'Total': 'inline label - always visible', });
lyr_Corredores_Industriales_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});