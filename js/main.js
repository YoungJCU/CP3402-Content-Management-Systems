// main.js — 可靠的交互脚本（购物车、本地登录、导航、语言切换）
(function(){
  'use strict';
  function qs(id){ return document.getElementById(id); }

  // --- Translations ---
  var translations = {
    zh: {
      'meta.title': 'ShopEase — 轻量级购物软件',
      'meta.description': '简洁、有设计感的购物软件原型 — ShopEase。产品目录、产品延伸与服务。',
      'brand.name': 'ShopEase',
      'nav.home': '首页',
      'nav.products': '产品',
      'nav.about': '关于',
      'nav.login': '登录',
      'nav.logout': '登出',
      'nav.cart': '购物车',
      'hero.title': 'ShopEase — 将购物变得简单而优雅',
      'hero.lead': '一个轻量级、设计感强的购物软件原型。',
      'btn.viewProducts': '查看产品',
      'btn.learnMore': '了解更多',
      'features.title': '核心亮点',
      'feature.ui.title': '简洁的界面',
      'feature.ui.lead': '以内容为中心的布局，减少干扰，提高转化率。',
      'feature.scale.title': '可扩展',
      'feature.scale.lead': '模块化设计，便于扩展与集成。',
      'feature.interactive.title': '轻量互动',
      'feature.interactive.lead': '直观的购物流程和响应式 UI。',
      'products.featured': '精选产品',
      'product.lamp.name': '简约台灯',
      'product.lamp.price': '¥129',
      'product.lamp.alt': '简约台灯',
      'product.pillow.name': '布艺抱枕',
      'product.pillow.price': '¥59',
      'product.pillow.alt': '布艺抱枕',
      'product.mug.name': '陶瓷杯',
      'product.mug.price': '¥39',
      'product.mug.alt': '陶瓷杯',
      'product.charger.name': '便携随行充',
      'product.charger.price': '¥189',
      'product.charger.alt': '便携随行充',
      'product.charger.desc': '小巧大容量，快速充电。',
      'btn.addToCart': '加入购物车',
      'footer.copy': '© 2026 ShopEase — 为你的创业项目打造一个简洁的购物原型。',
      'about.title': '关于 ShopEase',
      'about.lead': 'ShopEase 致力于为小型商家提供简洁、高转化的购物页面与工具。',
      'about.extend.title': '产品延伸服务',
      'about.extend.p1': '自定义商店界面与主题设计，帮助品牌打造个性化体验。',
      'about.extend.p2': '集成库存、订单和支付解决方案，满足从小规模到中等规模业务的需求。',
      'about.extend.p3': '专业的营销与 SEO 支持，提升流量与转化。',
      'login.form.username': '用户名',
      'login.form.email': '邮箱（可选）',
      'login.form.username.placeholder': '输入你的名字',
      'login.form.email.placeholder': 'example@mail.com',
      'login.btn': '登录'
    },
    en: {
      'meta.title': 'ShopEase — Lightweight Shopping App',
      'meta.description': 'A clean, design-focused shopping prototype — ShopEase. Product catalog and extensions.',
      'brand.name': 'ShopEase',
      'nav.home': 'Home',
      'nav.products': 'Products',
      'nav.about': 'About',
      'nav.login': 'Login',
      'nav.logout': 'Logout',
      'nav.cart': 'Cart',
      'hero.title': 'ShopEase — Simple, elegant shopping',
      'hero.lead': 'A lightweight, well-designed shopping prototype.',
      'btn.viewProducts': 'View Products',
      'btn.learnMore': 'Learn more',
      'features.title': 'Highlights',
      'feature.ui.title': 'Clean UI',
      'feature.ui.lead': 'Content-first layout to reduce distractions and improve conversions.',
      'feature.scale.title': 'Scalable',
      'feature.scale.lead': 'Modular architecture for easy backend or CMS integration.',
      'feature.interactive.title': 'Lightweight Interactions',
      'feature.interactive.lead': 'Local cart simulation and responsive UI.',
      'products.featured': 'Featured Products',
      'product.lamp.name': 'Minimal Lamp',
      'product.lamp.price': '¥129',
      'product.lamp.alt': 'Minimal desk lamp',
      'product.pillow.name': 'Fabric Pillow',
      'product.pillow.price': '¥59',
      'product.pillow.alt': 'Decorative pillow',
      'product.mug.name': 'Ceramic Mug',
      'product.mug.price': '¥39',
      'product.mug.alt': 'Ceramic mug',
      'product.charger.name': 'Portable Charger',
      'product.charger.price': '¥189',
      'product.charger.alt': 'Portable charger',
      'product.charger.desc': 'Compact high-capacity charger for travel.',
      'btn.addToCart': 'Add to cart',
      'footer.copy': '© 2026 ShopEase — A clean shopping prototype.',
      'about.title': 'About ShopEase',
      'about.lead': 'ShopEase helps small businesses launch attractive, conversion-focused online stores.',
      'about.extend.title': 'Product Extensions',
      'about.extend.p1': 'Custom storefront themes and UI design to match brand identity.',
      'about.extend.p2': 'Integrated inventory, orders and payment workflows for growing businesses.',
      'about.extend.p3': 'Marketing and SEO support to increase traffic and conversions.',
      'login.form.username': 'Username',
      'login.form.email': 'Email (optional)',
      'login.form.username.placeholder': 'Enter your name',
      'login.form.email.placeholder': 'example@mail.com',
      'login.btn': 'Sign in'
    }
  };

  function applyTranslations(lang){
    var dict = translations[lang] || translations['zh'];
    // data-i18n text
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if(!key) return;
      var val = dict[key];
      if(typeof val === 'undefined') return;
      // special handling for <title> and <meta>
      if(el.tagName === 'TITLE'){
        document.title = val;
      } else if(el.tagName === 'META'){
        el.setAttribute('content', val);
      } else {
        el.textContent = val;
      }
    });
    // data-i18n-alt -> alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(function(el){
      var key = el.getAttribute('data-i18n-alt');
      if(!key) return;
      var val = dict[key];
      if(typeof val === 'undefined') return;
      el.setAttribute('alt', val);
    });
    // data-i18n-placeholder -> placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      var key = el.getAttribute('data-i18n-placeholder');
      if(!key) return;
      var val = dict[key];
      if(typeof val === 'undefined') return;
      el.setAttribute('placeholder', val);
    });
    // update cart label (may appear inside button)
    document.querySelectorAll('[data-i18n-cart]').forEach(function(el){
      el.textContent = dict['nav.cart'] || el.textContent;
    });
    // mark active lang button
    document.querySelectorAll('.lang-btn').forEach(function(b){
      if(b.getAttribute('data-lang') === lang) b.classList.add('active'); else b.classList.remove('active');
    });
  }

  function setLang(lang){
    try { localStorage.setItem('site_lang', lang); } catch(e){}
    applyTranslations(lang);
  }

  function getPreferredLang(){
    try{ var l = localStorage.getItem('site_lang'); if(l) return l; } catch(e){}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'zh';
    return nav.indexOf('en') === 0 ? 'en' : 'zh';
  }

  // --- existing cart/auth/nav logic ---
  function safeParseInt(v, fallback){
    var n = parseInt(v, 10);
    return Number.isNaN(n) ? fallback : n;
  }

  function getCart(){
    try { return safeParseInt(localStorage.getItem('shop_cart') || '0', 0); } catch(e){ return 0; }
  }
  function setCart(n){
    try { localStorage.setItem('shop_cart', String(n)); } catch(e){}
    var el = qs('cart-count'); if(el) el.textContent = String(n);
  }
  function updateCartUI(){
    var el = qs('cart-count'); if(el) el.textContent = String(getCart());
  }

  function getUser(){
    try { return JSON.parse(localStorage.getItem('shop_user') || 'null'); } catch(e){ return null; }
  }
  function setUser(u){
    try {
      if(u) localStorage.setItem('shop_user', JSON.stringify(u));
      else localStorage.removeItem('shop_user');
    } catch(e){}
    renderAuth();
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>\"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c];
    });
  }

  function initials(name){
    if(!name) return '';
    var parts = name.trim().split(/\s+/);
    if(parts.length === 1) return parts[0].slice(0,1).toUpperCase();
    return (parts[0].slice(0,1) + parts[parts.length-1].slice(0,1)).toUpperCase();
  }

  function renderAuth(){
    var authArea = qs('auth-area');
    if(!authArea) return;
    var user = getUser();
    var lang = getPreferredLang();
    if(user && user.name){
      var name = escapeHtml(user.name);
      var sig = initials(user.name);
      authArea.innerHTML = '<span class="auth-meta"><span class="auth-avatar">' + sig + '</span><span class="auth-username">' + name + '</span></span> <button id="logout-btn" class="btn">' + (translations[lang] && translations[lang]['nav.logout'] ? translations[lang]['nav.logout'] : '登出') + '</button>';
    } else {
      authArea.innerHTML = '<a href="./login.html" data-i18n="nav.login">登录</a>';
    }
  }

  function initNavToggle(){
    var navToggle = qs('nav-toggle');
    var nav = qs('main-nav');
    if(!navToggle || !nav) return;
    navToggle.addEventListener('click', function(){
      var style = getComputedStyle(nav);
      if(style.display === 'none'){
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
      } else {
        nav.style.display = 'none';
      }
    });
  }

  function initDelegation(){
    document.addEventListener('click', function(e){
      var t = e.target;

      // add-to-cart
      if(t && (t.classList && t.classList.contains('add-to-cart'))){
        e.preventDefault();
        var current = getCart();
        setCart(current + 1);
        var original = t.textContent;
        t.textContent = (translations[getPreferredLang()] && translations[getPreferredLang()]['btn.addToCart']) || '已加入';
        t.disabled = true;
        setTimeout(function(){ t.textContent = original || ((translations[getPreferredLang()] && translations[getPreferredLang()]['btn.addToCart']) || '加入购物车'); t.disabled = false; }, 900);
        return;
      }

      // cart button
      if(t && t.id === 'cart-btn'){
        e.preventDefault();
        var label = (translations[getPreferredLang()] && translations[getPreferredLang()]['nav.cart']) || 'Cart';
        alert(label + ': ' + getCart());
        return;
      }

      // logout
      if(t && t.id === 'logout-btn'){
        e.preventDefault();
        setUser(null);
        alert((translations[getPreferredLang()] && translations[getPreferredLang()]['nav.logout']) || '已登出');
        return;
      }

      // language buttons
      if(t && t.classList && t.classList.contains('lang-btn')){
        var L = t.getAttribute('data-lang'); if(L) setLang(L);
        return;
      }
    });
  }

  function initStorageListener(){
    window.addEventListener('storage', function(e){
      if(!e) return;
      if(e.key === 'shop_user') renderAuth();
      if(e.key === 'shop_cart') updateCartUI();
      if(e.key === 'site_lang') applyTranslations(getPreferredLang());
    });
  }

  // initialize
  document.addEventListener('DOMContentLoaded', function(){
    try{ updateCartUI(); } catch(e){}
    try{ renderAuth(); } catch(e){}
    try{ initNavToggle(); } catch(e){}
    try{ initDelegation(); } catch(e){}
    try{ initStorageListener(); } catch(e){}
    // language init
    var lang = getPreferredLang();
    applyTranslations(lang);
  });

})();
