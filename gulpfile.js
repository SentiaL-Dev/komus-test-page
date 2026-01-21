const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const browserSync = require('browser-sync').create();

// Пути
const paths = {
    scss: {
        src: 'scss/**/*.scss',
        main: 'scss/main.scss',
        dest: 'css/'
    },
    html: {
        src: '*.html'
    },
    js: {
        src: '*.js'
    }
};

// Компиляция SCSS в CSS
function compileSass() {
    return gulp.src(paths.scss.main)
        .pipe(sourcemaps.init())
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer({
            cascade: false
        }))
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(paths.scss.dest))
        .pipe(browserSync.stream());
}

// Минификация CSS
function minifyCSS() {
    return gulp.src('css/main.css')
        .pipe(cleanCSS())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest(paths.scss.dest));
}

// Запуск локального сервера
function serve() {
    browserSync.init({
        server: {
            baseDir: './'
        }
    });

    gulp.watch(paths.scss.src, compileSass);
    gulp.watch(paths.html.src).on('change', browserSync.reload);
    gulp.watch(paths.js.src).on('change', browserSync.reload);
}

// Сборка для продакшена
const build = gulp.series(compileSass, minifyCSS);

// Экспорт задач
exports.sass = compileSass;
exports.minify = minifyCSS;
exports.serve = serve;
exports.build = build;
exports.default = gulp.series(compileSass, serve);
