<!DOCTYPE HTML PUBLIC “-//W3C//DTD HTML 4.01 Frameset//IT” “http://www.w3.org/TR/html4/frameset.dtd”>
<html lang="it">
<head>
	<title>Lezione node express</title>
    <script src="https://code.jquery.com/jquery-3.6.0.js"></script>
	<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
	<link href="style.css" rel="stylesheet">

  <style>
	#centrale
	{
		width: 50%;
		margin: auto;
		margin-top: 20px;
		text-align: center;
	}

	select
	{
		background-color: white;
		width: 60%;
		color: #F28918;
		margin-top: 5px;
		padding: 10px;
		font-size: 20px;
		border-radius: 5px
	}
  </style>
</head>

<body>
	<div class="intestazione text-center p-3" >
		<h2> HOMEPAGE dei GRAFICI</h2>
	</div>

    <div id="centrale">
		<select id="categorie"></select><br>
		<select id="trimestre"></select>
	</div>

	<div id="chartDiv" style="width:50%; height:300px; margin:0 auto;"></div>

  <script>

	  select_categorie=$("#categorie");
	  select_trimestre=$("#trimestre");

	  function azzeraTrimestre()
	  {
		select_trimestre.empty();
		select_trimestre.append('<option value=0> -- Selezionare il trimestre --</option>');
	  }

	  function caricaTrimestre()
	  {
		categoria_id=$("#categorie option:selected").attr("value");
		if (categoria_id==0)
			azzeraTrimestre();
		else
			$.get("http://localhost:5000/service/categoria/"+categoria_id,
				function(data)
				{
	//				data=JSON.parse(data);
					azzeraTrimestre();
					let serie = [];
					$.each(data, function(key, value)
					{
						select_trimestre.append("<option value="+value.trimestre+">"+"( "+value.trimestre+" ) " + value.uscite+"</option>");
						serie.push({x: value.trimestre, y: parseInt(value.uscite)});
					});
					JSC.Chart('chartDiv', {
					   type: 'vertical column',
					   series: [
						  {points: serie
///							[
///								{x: 'Mah', y: 50},
///								{x: 'Oranges', y: 42}
///							 ]
						  }
					   ]
					});
				}
			);
	  }

	  $(document).ready(
		function(){
			$.get(
				"http://localhost:5000/service/categoria",
				function(data)
				{
					const jsonStr = JSON.stringify(data);
					console.log('Evviva ho preso il JSON'+jsonStr);
//					$("#testo").text(jsonStr);
//					select_categorie.append('<option value=0> -- Selezionare la marca --</option>');
					$.each(	data, function(key, value)
						{
							select_categorie.append('<option value='+value.ID_CAT+'>'+value.MONEYMAP+'</option>');
						}
					);
					select_categorie.change(caricaTrimestre);
				}
			);
		});
  </script>
</body>
<script src="https://code.jscharting.com/2.9.0/jscharting.js"></script>

</html>