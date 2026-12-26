const app = document.getElementById('app');

// Certificate files are served from the local assets/certificates folder.
const certificateConfig = {
  imageSrc: './assets/certificates/certificate.jpeg',
  pdfHref: './assets/certificates/certificate.pdf',
  altText: 'parthasarathi R - Data Structures and Algorithms | C certificate',
  imageName: 'parthasarathi-R-Data-Structures-and-Algorithms-C-Certificate.jpeg',
  pdfName: 'parthasarathi-R-Data-Structures-and-Algorithms-C-Certificate.pdf',
};

app.innerHTML = `
  <section id="head">
    <div class="header">
      <div class="container-fluid"><div class="header_area">
        <div style="float: left">
          <a href="https://www.mindluster.com/" title="Learnatube" class="logo-mb">
            <img alt="MindLuster Logo" src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/4.webp">
          </a>
          <ul>
            <li><a href="https://www.mindluster.com/" title="MindLuster">Home</a></li>
            <li><a href="https://www.mindluster.com/free-online-courses" title="Free Online Courses">Categories</a></li>
            <li><a href="https://www.mindluster.com/recent-courses" title="Recent Courses">Recent Courses</a></li>
            <li><a href="https://www.mindluster.com/cv" title="CV Maker">Create CV</a></li>
            <li><a href="https://www.mindluster.com/books-summaries" title="Books Summaries">Books Summaries</a></li>
            <li><a class="nav-link" title="More">More <i class="fa fa-caret-down"></i></a></li>
            <li><a style="color: #074887" class="hidden-sm"><i class="fa fa-search"></i></a></li>
          </ul>
        </div>
        <span class="login_reg">
          <a class="btn" href="https://www.mindluster.com/register"><span class="fa fa-user">&nbsp;&nbsp;</span>Sign Up</a>
          <a class="btn" href="https://www.mindluster.com/login"><span class="fa fa-sign-in-alt"></span>&nbsp;&nbsp;Login</a>
        </span>
      </div></div>
    </div>
  </section>
  <div class="header-space"></div>
  <span class="header-mob">
    <div class="sidenav" id="mobile-sidenav">
      <a class="closebtn" id="close-mobile-menu" role="button">&times;</a>
      <div class="side_logo"><a href="https://www.mindluster.com/"><picture>
        <source srcset="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/2.webp" type="image/webp">
        <img alt="MindLuster Logo" src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/4.webp">
      </picture></a></div>
      <div class="mobile-nav-links">
        <a href="https://www.mindluster.com/cv">Create CV</a>
        <a href="https://www.mindluster.com/books-summaries">Books Summaries</a>
        <a href="https://www.mindluster.com/online-courses">Online Courses</a>
        <a href="https://www.mindluster.com/blog">Blog</a>
        <a href="https://www.mindluster.com/communities">Communities</a>
      </div>
    </div>
    <div class="top_menu" style="border-bottom: 1px solid #bfbfbf"><div class="container"><div class="row">
      <div class="col-4"><a href="https://www.mindluster.com/login"><span class="fa mob_icons"></span><br>Login</a></div>
      <div class="col-4"></div>
      <div class="col-4"><a href="https://www.mindluster.com/register"><span class="fa fa-user mob_icons"></span><br>Sign up</a></div>
    </div></div></div>
    <div class="brand_mb"><a href="https://www.mindluster.com/"><picture>
      <source srcset="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/2.webp" type="image/webp">
      <img alt="MindLuster Logo" src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/4.webp">
    </picture></a></div>
    <div class="sticky_zero"><div class="container" style="border-bottom: 1px solid #273044"><div class="row">
      <div class="col-3 d-flex align-content-center align-items-center"><a id="open-mobile-menu" role="button"><i class="fa fa-bars" style="color: #fff"></i></a></div>
      <div class="col-3"><a href="https://www.mindluster.com/free-online-courses">Categories</a></div>
      <div class="col-3"><a href="https://www.mindluster.com/recent-courses">Recent</a></div>
      <div class="col-3"><a href="#"><i class="fa fa-search mob_icons" style="font-size:28px;position:relative!important;top:4px!important;color:white"></i><br></a></div>
    </div></div></div>
  </span>
  <div class="main"><div class="container"><div class="row">
    <div class="col-lg-12"><h1 class="text-center">
      We appreciate <b>parthasarathi R</b> for Studying<br>
      <b>Data Structures and Algorithms | C</b>
    </h1></div>
    <div class="col-sm-12 text-center">
      <a href="${certificateConfig.imageSrc}" download="${certificateConfig.imageName}">
        <img class="cert" src="${certificateConfig.imageSrc}" alt="${certificateConfig.altText}">
      </a>
    </div>
    <div class="col-sm-12 text-center" style="margin-top:20px">
      <a class="share_btn down_btn" href="${certificateConfig.imageSrc}" download="${certificateConfig.imageName}"><i class="fas fa-download"></i> Download image</a>
      <a class="share_btn btn-danger" href="${certificateConfig.pdfHref}" target="_blank" rel="noopener"><i class="fas fa-file-pdf"></i> View PDF</a>
      <a id="download-certificate-pdf" class="share_btn btn-danger" href="${certificateConfig.pdfHref}" download="${certificateConfig.pdfName}"><i class="fas fa-download"></i> Download PDF</a>
      <a class="share_btn twitter_btn" target="_blank" href="http://twitter.com/share?text=Certificate%20For%20parthasarathi%20R%20About%20Data%20Structures%20and%20Algorithms%20|%20C&url=https://www.mindluster.com/student/certificate/260adb54"><i class="fab fa-twitter"></i> Share</a>
      <a class="share_btn linkedin_btn" target="_blank" href="https://www.linkedin.com/shareArticle?mini=true&url=https://www.mindluster.com/student/certificate/260adb54"><i class="fab fa-linkedin"></i> Share</a>
      <a class="share_btn fb_share_btn" target="_blank" href="https://www.facebook.com/sharer/sharer.php?u=https://www.mindluster.com/student/certificate/260adb54"><i class="fab fa-facebook-square"></i> Share Certificate</a>
    </div>
  </div></div></div>
  <div class="sticky-telegram-footer" style="position: sticky"><div class="footer-container">
    <div><div class="telegram-info"><div class="bot-icon"><picture>
      <source srcset="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/new_bot_icon.webp" type="image/webp">
      <source srcset="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/new_bot_icon.png" type="image/png">
      <img src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/new_bot_icon.png" alt="M3aarf Telegram">
    </picture></div><div class="main-text">Our Telegram Channel</div></div></div>
    <div><a href="https://t.me/mindluster" target="_blank" class="btn join_now_button">Join Now</a></div>
  </div></div>
  <footer class="new_footer_area">
    <div class="chat_bot"><div class="container"><div class="row">
      <div class="col-lg-8"><div class="space"></div><div style="font-size:26px"><b>Subscribe Now For Free in Our Telegram Channel</b></div>
        <p>The Bot Will bring you many important educational resources through Telegram application</p>
        <div class="text-left"><a href="https://t.me/mindluster" target="_blank" class="btn btn-success btn-lg"><i class="fab fa-telegram"></i> Subscribe Now</a><div class="space"></div></div>
      </div>
      <div class="col-lg-4 text-center"><picture>
        <source srcset="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/m3aarf_bot.webp" type="image/webp">
        <img class="img-fluid" width="70%" src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/m3aarf_bot.png" alt="Telegram bot">
      </picture></div>
    </div></div></div>
    <div class="new_footer_top"><div class="container"><div class="row">
      <div class="col-lg-3 col-md-6">
        <a href="https://www.mindluster.com/"><div class="m-20 f_widget"><img width="70%" alt="MindLuster Logo" src="https://c.animaapp.com/RpIXmhmI51lhsOTVdG-6qA/assets/4.webp"></div></a>
        <div class="f_widget social-widget"><div class="f_social_icon">
          <a target="_blank" href="https://www.facebook.com/share/1Be4tswYAz/?mibextid=wwXIfr" class="fab fa-facebook"></a>
          <a target="_blank" href="https://x.com/mindluster0" class="fab fa-twitter"></a>
          <a target="_blank" href="https://www.linkedin.com/company/mindluster" class="fab fa-linkedin"></a>
          <a target="_blank" href="https://www.youtube.com/channel/UC6uGNeY2eZkg7yUVxaRSq2Q" class="fab fa-youtube"></a>
          <a target="_blank" href="https://t.me/mindluster" class="fab fa-telegram"></a>
        </div></div><br>for Business Contact<br><a href="mailto:business@mindluster.com">business@mindluster.com</a><br>
        for Contact Us<br><a href="mailto:support@mindluster.com">support@mindluster.com</a>
      </div>
      <div class="col-lg-3 col-md-6"><div class="f_widget about-widget"><ul class="list-unstyled f_list">
        <li><a href="https://www.mindluster.com/">Home</a></li><li><a href="https://www.mindluster.com/free-online-courses">Courses</a></li>
        <li><a href="https://www.mindluster.com/popular-online-courses">Popular Courses</a></li><li><a href="https://www.mindluster.com/countdown">Upcoming Events</a></li>
        <li><a style="cursor:pointer" class="hidden-sm">Search <i class="fa fa-search"></i></a></li>
      </ul></div></div>
      <div class="col-lg-3 col-md-6"><div class="f_widget about-widget"><ul class="list-unstyled f_list">
        <li><a href="https://www.mindluster.com/certificate/38/React-Projects-Workshops-video">React Projects Workshops</a></li>
        <li><a href="https://www.mindluster.com/certificate/39/Node-js-back-end-JavaScript-video">Node js back end JavaScript</a></li>
        <li><a href="https://www.mindluster.com/certificate/40/Python-programming-language-video">Python programming language</a></li>
      </ul></div></div>
      <div class="col-lg-3 col-md-6"><div class="f_widget about-widget"><ul class="list-unstyled f_list">
        <li><a href="https://www.mindluster.com/certified/check"><i class="fas fa-certificate"></i> Check Certificate</a></li>
        <li><a href="https://www.mindluster.com/contact-us"><i class="fas fa-envelope"></i> Contact Us</a></li>
        <li><a href="https://www.mindluster.com/privacy-policy"><i class="fas fa-check-circle"></i> Privacy Policy</a></li>
        <li><a href="https://www.mindluster.com/about"><i class="fas fa-info-circle"></i> About US</a></li>
        <li><a href="https://www.mindluster.com/youtube-usage-policy"><i class="fas fa-copyright"></i> Youtube Copyrights</a></li>
        <li><a href="https://www.mindluster.com/copyright"><i class="fas fa-copyright"></i> Copyrights</a></li>
        <li><a href="https://www.mindluster.com/terms-and-conditions"><i class="fas fa-question-circle"></i> Terms</a></li>
        <li><a href="https://www.mindluster.com/free-vs-paid-certificates"><i class="fas fa-certificate"></i> Certificates Difference</a></li>
      </ul></div></div>
    </div></div><div class="footer_bg"></div></div>
    <div class="footer_bottom"><div class="container"><div class="row align-items-center">
      <div class="col-lg-6 col-sm-7"><p class="mb-0">&copy; Mindluster.. 2026 All rights reserved.</p></div>
    </div></div></div>
  </footer>
`;

const sidenav = document.getElementById('mobile-sidenav');
document.getElementById('open-mobile-menu').addEventListener('click', () => sidenav.style.width = '250px');
document.getElementById('close-mobile-menu').addEventListener('click', () => sidenav.style.width = '0');
