window.onload = function() {
  var animated = false;

  window.addEventListener('scroll', function() {
      if (!animated && window.scrollY >= 500) {
          animated = true;
          startAnimation();
      }
  });

  function startAnimation() {
      var progressBars = [
          { canvasId: 'canvas1', procentId: 'procent1', percentage: 70 },
          { canvasId: 'canvas2', procentId: 'procent2', percentage: 95 },
          { canvasId: 'canvas3', procentId: 'procent3', percentage: 100 }
      ];

      progressBars.forEach(function(bar) {
          var can = document.getElementById(bar.canvasId),
              spanProcent = document.getElementById(bar.procentId),
              c = can.getContext('2d');

          var posX = can.width / 2,
              posY = can.height / 2,
              fps = 1000 / 200,
              procent = 0,
              oneProcent = 360 / 100,
              result = oneProcent * bar.percentage;

          c.lineCap = 'round';
          arcMove();

          function arcMove() {
              var degrees = 0;
              var arcInterval = setInterval(function() {
                  degrees += 1;
                  c.clearRect(0, 0, can.width, can.height);
                  procent = degrees / oneProcent;

                  spanProcent.innerHTML = procent.toFixed();

                  c.beginPath();
                  c.arc(posX, posY, 60, (Math.PI / 180) * 270, (Math.PI / 180) * (270 + 360));
                  c.strokeStyle = '#fff';
                  c.lineWidth = '10';
                  c.stroke();

                  c.beginPath();
                  c.strokeStyle = '#1758a7';
                  c.lineWidth = '10';
                  c.arc(posX, posY, 60, (Math.PI / 180) * 270, (Math.PI / 180) * (270 + degrees));
                  c.stroke();
                  if (degrees >= result) clearInterval(arcInterval);
              }, fps);
          }
      });
  }

}

window.addEventListener("scroll", function() {
  var scrollPosition = window.scrollY;

  var ab2Line = document.querySelector('.ab2Line');
  var ab4Line = document.querySelector('.ab4Line');
  var ab5Line = document.querySelector('.ab5Line');
  var ab3Lines = document.querySelectorAll('.ab3-box .ab3Line');

  if (scrollPosition >= 500 && !ab2Line.classList.contains('animated')) {
    startAnimation(ab2Line);
    ab2Line.classList.add('animated');
}


  if (scrollPosition >= 2800 && !ab4Line.classList.contains('animated')) {
      startAnimation(ab4Line);
      ab4Line.classList.add('animated');
  }

  if (scrollPosition >= 3500 && !ab5Line.classList.contains('animated')) {
    startAnimation(ab5Line);
    ab5Line.classList.add('animated');
}

  ab3Lines.forEach(function(ab3Line) {
      var rect = ab3Line.getBoundingClientRect();
      var ab3LinePosition = rect.top + window.scrollY;

      if (scrollPosition >= ab3LinePosition - 700 && !ab3Line.classList.contains('animated')) {
          startAnimation(ab3Line);
          ab3Line.classList.add('animated');
      }
  });
});

function startAnimation(element) {
  var targetWidth = 100;
  var currentWidth = 0;
  var start = null;

  function animateLine(timestamp) {
      if (!start) start = timestamp;
      var progress = timestamp - start;
      currentWidth = Math.min((progress / 500) * targetWidth, targetWidth); // 控制动画持续时间为0.5秒

      element.style.width = currentWidth + "px";

      if (currentWidth < targetWidth) {
          requestAnimationFrame(animateLine);
      }
  }

  requestAnimationFrame(animateLine);
}

const counterUp = window.counterUp && window.counterUp.default

const callback = entries => {
	entries.forEach( entry => {
		const el = entry.target
		if ( entry.isIntersecting && ! el.classList.contains( 'is-visible' ) ) {
			counterUp( el, {
				duration: 800,
				delay: 16,
			} )
			el.classList.add( 'is-visible' )
		}
	} )
}

const IO = new IntersectionObserver( callback, { threshold: 1 } )

const el = document.querySelector( '.counter' )
if ( counterUp && el ) IO.observe( el )