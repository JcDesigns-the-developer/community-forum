FROM php:8.3-apache

RUN apt-get update && apt-get install -y --no-install-recommends \
    libfreetype6-dev libjpeg62-turbo-dev libpng-dev libicu-dev libzip-dev libcurl4-openssl-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" gd intl mysqli pdo_mysql zip opcache mbstring curl \
    && a2enmod rewrite headers expires \
    && rm -rf /var/lib/apt/lists/*

RUN { \
    echo "file_uploads=On"; \
    echo "upload_max_filesize=16M"; \
    echo "post_max_size=20M"; \
    echo "memory_limit=256M"; \
    echo "max_execution_time=120"; \
    echo "date.timezone=UTC"; \
} > /usr/local/etc/php/conf.d/backdoorforums.ini

WORKDIR /var/www/html
EXPOSE 80
